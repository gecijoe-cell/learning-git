# School Record Sample Project

This sample repository includes a static HTML school record dashboard and a basic DevOps/observability stack:

- Dockerfile
- docker-compose.yml
- Kubernetes manifests
- Terraform deployment example
- Ansible playbook for Linux webservers
- GitHub Actions workflow
- Jenkins pipeline sample
- Prometheus and Grafana stack configuration

## Run locally with Docker Compose

1. Build and start containers:
   ```bash
   docker-compose up --build
   ```
2. Visit http://localhost:8080

## Kubernetes

Apply the manifest files with:
```bash
kubectl apply -f k8s/deployment.yaml
```

## Terraform

Initialize and apply:
```bash
cd terraform
terraform init
terraform apply
```

## Ansible

Run the playbook on Linux hosts:
```bash
ansible-playbook -i hosts ansible/playbook.yml
```
