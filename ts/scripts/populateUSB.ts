import si from 'systeminformation';
import clc from 'cli-color';
import drivelist from 'drivelist'

// Interfacing with the 
interface Platform {
    name: string;
    versions: number[];
}

/* 
    SUPPORTTED OPERATING SYSTEMS CAN BE ADDED. 
    ADD AN ISSUE TO THE GIT REPO. 
    DO NOT PULL-REQUEST.
*/

const supportedPlatforms: Platform[] = [
    {
        name: "NixOS",
        versions: [25.05]
    },
    {
        name: "MacOS",
        versions: [15.4]
    },
    {
        name: "Kali Linux",
        versions: [2023.2]
    },
    {
        name: "Durango",
        versions: [10.0]
    }
];

async function getSystemInfo() {
    const osInfo = await si.osInfo();
    const cpuInfo = await si.cpu();

    console.debug(
        `\n`,
        clc.red("DEBUG"), `\n`,
        clc.red(`${clc.bold(`Operating System (Distro):`)} ${osInfo.distro} \n ${clc.bold(`Release:`)} ${osInfo.release}`)
    );
}

async function getMassStorageDevices() {
    const drives = await drivelist.list();
    drives.map((drive) => {
        if (drive.busType === "USB") {
            console.log(
                `Device: ${drive.device}`,
                `\n`,
                `Description: ${drive.description}`,
                `\n`,
                `\n`
            );
        }
    })
}

 /* 
    This code is going to fall off before GTA 6 Releases.
    I will give 5 dollars to Kids Helpline Australia if this is false.
 */

getMassStorageDevices();
getSystemInfo();