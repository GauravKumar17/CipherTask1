# AWS S3 Static Website Hosting Assignment

## Name

Gaurav Kumar

## Registration Number

12324893

## Deployed Website Link

http://gaurav-websitesite-1.s3-website-us-east-1.amazonaws.com

## Project Overview

This project demonstrates the use of Amazon S3 for object storage, static website hosting, version control, and lifecycle management. A static website was deployed using S3, with versioning enabled to manage multiple versions of files, and lifecycle rules configured to optimize storage costs.

## Features Implemented

### 1. S3 Bucket Creation

A new S3 bucket was created with a globally unique name to store website files.

### 2. Versioning

Versioning was enabled on the bucket to maintain multiple versions of objects. The same file was uploaded multiple times after modification to demonstrate version control.

### 3. Static Website Hosting

Static website hosting was enabled in the bucket properties. The index document was configured, and the website was made publicly accessible using bucket permissions.

### 4. Lifecycle Rules

Lifecycle rules were created to automate storage management:

* Transitioned objects to Standard-IA storage class after a defined period.
* Configured deletion of noncurrent object versions after a specified number of days.

## Screenshots

### S3 Bucket Objects

![S3 Bucket](screenshots/bucket.png)

### Versioning Enabled

![Versioning](screenshots/versions.png)

### Static Website Hosting

![Hosting](screenshots/static.png)

### Lifecycle Rule Configuration

![Lifecycle](screenshots/lifecycles.png)

## Challenges Faced

* Encountered issues with bucket policy due to Block Public Access settings.
* Faced permission errors while making the bucket public.
* Resolved access issues by configuring account-level and bucket-level settings properly.

## Learnings

* Gained understanding of object storage in Amazon S3.
* Learned how versioning helps maintain file history.
* Understood how static website hosting works using S3.
* Explored lifecycle rules for cost optimization and automation.

## Conclusion

This assignment provided practical experience with AWS S3 services, including hosting a static website, managing object versions, and optimizing storage costs using lifecycle policies.
