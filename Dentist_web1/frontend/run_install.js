const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const cwd = 'f:\\Aatu_jhatu_devop\\Dentist_web1'
const logFile = path.join(cwd, 'install_result.txt')

try {
    fs.writeFileSync(logFile, 'Starting npm install...\n')
    const output = execSync('npm install', {
        cwd,
        encoding: 'utf8',
        timeout: 300000,
        maxBuffer: 10 * 1024 * 1024
    })
    fs.appendFileSync(logFile, output + '\nDONE\n')
} catch (err) {
    fs.appendFileSync(logFile, 'ERROR: ' + err.message + '\nSTDOUT: ' + (err.stdout || '') + '\nSTDERR: ' + (err.stderr || '') + '\n')
}
