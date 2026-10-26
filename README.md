# AWS S3 and CloudFront Static Website Deployment

## Project Overview
A hands-on DevOps lab focused on hosting a static website using Amazon S3 and delivering content securely through Amazon CloudFront.

## Objectives
- Host static HTML, CSS, and JavaScript files.
- Configure an S3 bucket for website content.
- Distribute website content using CloudFront.
- Understand HTTPS, origin access, and caching.
- Practice troubleshooting common deployment issues.
- Review monitoring and auditing with CloudWatch and CloudTrail.

## Architecture

**Developer → GitHub → Amazon S3 → Amazon CloudFront → End User**

CloudFront can use an S3 bucket as its origin. For production, use Origin Access Control (OAC) to restrict direct access to the bucket and serve content through CloudFront.

## AWS Services and Tools
- **Amazon S3:** Stores website files.
- **Amazon CloudFront:** Content delivery network (CDN) with HTTPS support.
- **IAM and S3 bucket policy:** Manage permissions and origin access.
- **Amazon CloudWatch:** Supports monitoring and metrics.
- **AWS CloudTrail:** Records supported AWS API activity.
- **Git and GitHub:** Version control and source-code management.

## Project Files
- `index.html` — Project overview and deployment checklist.
- `style.css` — Page styling and responsive layout.
- `script.js` — Interactive checklist progress tracking.

## Deployment Workflow
1. Create an S3 bucket.
2. Upload the website files.
3. Configure CloudFront with the S3 bucket as its origin.
4. Configure Origin Access Control (OAC) and the bucket policy.
5. Set `index.html` as the default root object.
6. Enable HTTPS through the CloudFront distribution.
7. Test the CloudFront URL.
8. Review monitoring and audit information.
9. Invalidate cached objects after updates when necessary.

## Troubleshooting

| Issue | What to check |
|---|---|
| 403 Forbidden | OAC configuration, bucket policy, and object permissions |
| 404 Not Found | Object key, file upload, and default root object |
| Old content displayed | CloudFront cache and invalidation |
| CSS or JavaScript missing | File paths, object keys, and browser network errors |
| Distribution not ready | CloudFront deployment status |

## Security Considerations
- Prefer a private S3 bucket with CloudFront OAC.
- Apply least-privilege IAM permissions.
- Avoid embedding AWS credentials in source code.
- Use HTTPS for website delivery.

## Validation
- Confirm the CloudFront distribution is deployed.
- Open the CloudFront URL.
- Verify the page, styles, and checklist functionality.
- Test expected error scenarios and document the results.

## Learning Outcome
Practice static website deployment concepts, CDN configuration, access control, troubleshooting, and AWS monitoring.

**Note:** This repository documents the lab and provides the front-end files. Actual AWS deployment must be performed and verified separately.
