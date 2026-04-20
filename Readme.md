# AWS EC2 Static Website Hosting Assignment

## Project Overview

This project demonstrates how to deploy a static website (HTML, CSS, JS) on an AWS EC2 instance and manage access using IAM users with different permission levels.
---

## Live Project

**Elastic IP Link:**
http://18.209.83.55

---


## IAM User Configuration

### User 1: No Access

* Created IAM user with **no permissions**
* Unable to view EC2 instances

### 🔹 User 2: EC2 Access

* Created IAM user with policy:

  * `AmazonEC2FullAccess`
* Can view and manage EC2 instances

---

## Screenshots

### EC2 Instance (Running)

![EC2 Screenshot](./screenshots/ec2.png)

### User 1 Login (No Access)

![User1 Screenshot](./screenshots/user1.png)

### User 2 Login (With EC2 Access)

![User2 Screenshot](./screenshots/user2.png)

---

## Challenges Faced

* Faced SSH connection timeout due to incorrect security group settings
* Resolved `.pem` key permission issue using:

  ```
  chmod 400 assign2.pem
  ```
---

## Conclusion

Successfully deployed a static website on AWS EC2 using Nginx and implemented IAM users with different access levels, demonstrating cloud deployment and access control.

---

