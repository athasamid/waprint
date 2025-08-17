// services/printService.js
import { exec } from "child_process";

class PrintService {
    constructor(config = {}) {
        this.config = config;
        this.printerStatus = { online: false, lastCheck: null };
    }

    /**
     * Get available printers based on OS
     */
    static async getPrinters() {
        return new Promise((resolve, reject) => {
            let command;

            if (process.platform === "win32") {
                command = `powershell -Command "Get-Printer | Select-Object Name, PrinterStatus"`;
            } else if (process.platform === "darwin") {
                command = `lpstat -p`;
            } else {
                command = `lpstat -a`;
            }

            exec(command, (error, stdout, stderr) => {
                if (error) {
                    return reject(new Error(`Error fetching printers: ${stderr || error.message}`));
                }

                const printers = stdout
                    .split("\n")
                    .filter((line) => line.trim() !== "")
                    .map((line) => {
                        if (process.platform === "win32") {
                            const [name, status] = line.trim().split(/\s+/);
                            return { name, status };
                        } else {
                            const parts = line.split(" ");
                            return { name: parts[1], status: parts.includes("idle") ? "idle" : "unknown" };
                        }
                    });

                resolve(printers);
            });
        });
    }

    /**
     * Check status of specific printer
     */
    async getPrinterStatus(printerName) {
        return new Promise((resolve) => {
            let command;

            if (process.platform === "win32") {
                command = `powershell -Command "Get-Printer -Name '${printerName}' | Select-Object PrinterStatus"`;
            } else {
                command = `lpstat -p ${printerName}`;
            }

            exec(command, (error, stdout, stderr) => {
                const isOnline = !error && (stdout.includes("idle") || stdout.includes("Normal"));
                this.printerStatus = { online: isOnline, lastCheck: Date.now() };
                resolve(this.printerStatus);
            });
        });
    }

    /**
     * Print a file
     */
    async printFile(filePath, printerName) {
        return new Promise((resolve, reject) => {
            let command;

            if (process.platform === "win32") {
                command = `powershell -Command "Start-Process -FilePath '${filePath}' -Verb Print -PassThru | ForEach-Object { $_.WaitForExit() }"`;
            } else {
                command = `lp -d ${printerName} "${filePath}"`;
            }

            exec(command, (error, stdout, stderr) => {
                if (error) {
                    return reject(new Error(`Failed to print file: ${stderr || error.message}`));
                }
                resolve(`File sent to printer ${printerName}`);
            });
        });
    }
}

export default PrintService;
