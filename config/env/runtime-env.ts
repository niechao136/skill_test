import { EnvNamespace } from '@/../helpers';

export const config: EnvNamespace.IRuntimeEnv[] = [
    {
        key: 'Develop',
        serverBaseUrls: [
            {
                key: 'default',
                development: 'http://127.0.0.1:8080',
            },
        ],
    },
];
