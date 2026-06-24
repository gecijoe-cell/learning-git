terraform {
  required_providers {
    kubernetes = {
      source  = "hashicorp/kubernetes"
      version = ">= 2.0.0"
    }
  }
}

provider "kubernetes" {
  config_path = "~/.kube/config"
}

resource "kubernetes_namespace" "schoolapp" {
  metadata {
    name = "school-record"
  }
}

resource "kubernetes_deployment" "school_record" {
  metadata {
    name      = "school-record-deployment"
    namespace = kubernetes_namespace.schoolapp.metadata[0].name
    labels = {
      app = "school-record"
    }
  }

  spec {
    replicas = 2

    selector {
      match_labels = {
        app = "school-record"
      }
    }

    template {
      metadata {
        labels = {
          app = "school-record"
        }
      }

      spec {
        container {
          name  = "school-record"
          image = "school-record:latest"

          port {
            container_port = 80
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "school_record" {
  metadata {
    name      = "school-record-service"
    namespace = kubernetes_namespace.schoolapp.metadata[0].name
  }

  spec {
    selector = {
      app = "school-record"
    }

    port {
      port        = 80
      target_port = 80
    }

    type = "LoadBalancer"
  }
}
