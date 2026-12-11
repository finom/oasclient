import type { VovkConfig } from 'vovk';
import type { OpenAPIObject } from 'openapi3-ts/oas31';

type VovkSegmentConfig = NonNullable<NonNullable<VovkConfig['outputConfig']>['segments']>[string];

export default (oas: OpenAPIObject): VovkSegmentConfig => {
    const { info } = oas;
    return {
        package: {
            name: 'vovk-cli',
            version: info.version,
            description: info.description || info.title,
        },
        origin: oas.servers?.[0]?.url || 'http://localhost',
        readme: {},
        samples: {},
        openAPIMixin: {
            source: { url: 'generated-from-oas', fallback: '...' },
            getMethodName: () => 'generatedMethod',
            getModuleName: () => 'GeneratedModule',
        },
    };
    /*
    version,
    description: info.description,
    name,

    how to test?


    export interface VovkOutputConfig<TImports extends GeneratorConfigImports = GeneratorConfigImports> {
        origin?: string | null;
        package?: VovkPackageJson;
        readme?: VovkReadmeConfig;
        samples?: VovkSamplesConfig;
        openAPIObject?: Partial<OpenAPIObject>;
        reExports?: Record<string, string>;
        imports?: TImports;
        }
    */
};