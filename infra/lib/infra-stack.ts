import * as cdk from 'aws-cdk-lib'
import {
  Certificate,
  CertificateValidation,
  DnsValidatedCertificate,
} from 'aws-cdk-lib/aws-certificatemanager'
import {
  CloudFrontWebDistribution,
  OriginProtocolPolicy,
  SecurityPolicyProtocol,
  SSLMethod,
} from 'aws-cdk-lib/aws-cloudfront'
import { ARecord, HostedZone, RecordTarget } from 'aws-cdk-lib/aws-route53'
import { CloudFrontTarget } from 'aws-cdk-lib/aws-route53-targets'
import { BlockPublicAccess, Bucket } from 'aws-cdk-lib/aws-s3'
import { BucketDeployment, Source } from 'aws-cdk-lib/aws-s3-deployment'
import { Construct } from 'constructs'
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export type InfraStackProps = {
  domain: string
  cert: string
  zone: string // Optional, if you want to pass a pre-created Hosted Zone
  // Add any other properties you need for your stack
}

export class InfraStack extends cdk.Stack {
  constructor(
    scope: Construct,
    id: string,
    props: cdk.StackProps,
    config: InfraStackProps
  ) {
    super(scope, id, props)

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'InfraQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });

    const bucket = new Bucket(this, 'WebsiteBucket', {
      bucketName: config.domain.replace(/\./g, '-'),
      publicReadAccess: true,
      blockPublicAccess: BlockPublicAccess.BLOCK_ACLS_ONLY,
      websiteIndexDocument: 'index.html',
      websiteErrorDocument: 'error.html',
      removalPolicy: cdk.RemovalPolicy.DESTROY, // Only for dev/test environments
    })

    const distro = new CloudFrontWebDistribution(this, 'WebsiteBucketDistro', {
      viewerCertificate: {
        aliases: [config.domain],
        props: {
          acmCertificateArn: config.cert,
          sslSupportMethod: SSLMethod.SNI,
          minimumProtocolVersion: SecurityPolicyProtocol.TLS_V1_2_2021,
        },
      },
      defaultRootObject: 'index.html',
      originConfigs: [
        {
          customOriginSource: {
            domainName: bucket.bucketWebsiteDomainName,
            originProtocolPolicy: OriginProtocolPolicy.HTTP_ONLY,
          },
          behaviors: [{ isDefaultBehavior: true }],
        },
      ],
      errorConfigurations: [
        {
          responsePagePath: '/index.html',
          responseCode: 404,
          errorCode: 404,
        },
        {
          responsePagePath: '/index.html',
          responseCode: 504,
          errorCode: 504,
        },
      ],
    })

    const record = new ARecord(this, 'AliasRecord', {
      zone: HostedZone.fromHostedZoneAttributes(this, 'HostedZone', {
        hostedZoneId: config.zone,
        zoneName: config.domain,
      }),
      recordName: config.domain,
      target: RecordTarget.fromAlias(new CloudFrontTarget(distro)),
    })

    const deployment = new BucketDeployment(this, 'DeployWebsite', {
      sources: [Source.asset('../dist')],
      destinationBucket: bucket,
      distribution: distro,
      distributionPaths: ['/*/*', '/*', '/*/**/*'],
    })
  }
}
