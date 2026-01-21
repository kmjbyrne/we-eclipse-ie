#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib'
import { InfraStack } from '../lib/infra-stack'
import {
  Certificate,
  CertificateValidation,
} from 'aws-cdk-lib/aws-certificatemanager'
import { HostedZone, PublicHostedZone } from 'aws-cdk-lib/aws-route53'

const domain = 'weeclipse.ie'
const app = new cdk.App()

const certStack = new cdk.Stack(app, 'CertificateStack', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: 'us-east-1',
  },
  crossRegionReferences: true,
})

const zone = new HostedZone(certStack, 'HostedZone', {
  zoneName: domain,
  comment: 'Hosted zone for weeclipse.ie',
})

const cert = new Certificate(certStack, 'Cert', {
  domainName: domain,
  validation: CertificateValidation.fromDns(
    PublicHostedZone.fromHostedZoneId(certStack, 'Zone', zone.hostedZoneId)
  ),
})

const config = {
  domain: domain,
  cert: cert.certificateArn,
  zone: zone.hostedZoneId,
}

new InfraStack(
  app,
  'InfraStack',
  {
    env: {
      account: process.env.CDK_DEFAULT_ACCOUNT,
      region: process.env.CDK_DEFAULT_REGION,
    },
    crossRegionReferences: true,
  },
  config
)
