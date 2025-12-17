import fs from 'fs';
import path from 'path';

const CONFIG_PATH = path.join(process.cwd(), 'user-config.json');

// Default config
const DEFAULT_CONFIG = {
    rootDirectory: path.join(process.cwd(), 'content')
};

export function getConfig() {
    try {
        if (fs.existsSync(CONFIG_PATH)) {
            const fileContent = fs.readFileSync(CONFIG_PATH, 'utf-8');
            return { ...DEFAULT_CONFIG, ...JSON.parse(fileContent) };
        }
    } catch (error) {
        console.error('Failed to read config:', error);
    }
    return DEFAULT_CONFIG;
}

export function setConfig(newConfig: Partial<typeof DEFAULT_CONFIG>) {
    try {
        const currentConfig = getConfig();
        const updatedConfig = { ...currentConfig, ...newConfig };
        fs.writeFileSync(CONFIG_PATH, JSON.stringify(updatedConfig, null, 2));
        return updatedConfig;
    } catch (error) {
        console.error('Failed to write config:', error);
        throw error;
    }
}

export function getContentDir() {
    return getConfig().rootDirectory;
}
