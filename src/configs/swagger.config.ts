import { AuthModule } from '@core/auth/auth.module';
import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';

export async function setUpSwagger(
  app: INestApplication,
  appv2?: INestApplication,
) {
  const v1config = new DocumentBuilder()
    .setTitle('accounting system api')
    .setVersion('1.0.0')
    .addBearerAuth()
    .addSecurityRequirements('bearer')
    .build();

  const v2config = new DocumentBuilder()
    .setTitle('accounting system api')
    .setVersion('2.0.0')
    .addBearerAuth()
    .addSecurityRequirements('bearer')
    .build();

  const swaggerv1 = SwaggerModule.createDocument(app, v1config, {
    include: [AuthModule],
  });

  if (appv2) {
    const swaggerv2 = SwaggerModule.createDocument(appv2, v2config, {
      include: [],
    });

    SwaggerModule.setup('v2/docs', appv2, swaggerv2, {
      swaggerOptions: {
        persistAuthorization: true,
      },
    });
  }

  Object.values((swaggerv1 as OpenAPIObject).paths).forEach((path: any) => {
    Object.values(path).forEach((method: any) => {
      if (
        Array.isArray(method.security) &&
        method.security.includes('isPublic')
      ) {
        method.security = [];
      }
    });
  });

  SwaggerModule.setup('v1/docs', app, swaggerv1, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}
