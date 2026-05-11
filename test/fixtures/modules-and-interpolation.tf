module "network" {
  source = "terraform-aws-modules/vpc/aws"

  name = "${var.project_name}-network"
  cidr = "10.10.0.0/16"

  azs             = ["eu-west-1a", "eu-west-1b"]
  private_subnets = [for index in range(2) : cidrsubnet("10.10.0.0/16", 8, index)]
  public_subnets  = [for index in range(2) : cidrsubnet("10.10.0.0/16", 8, index + 100)]

  tags = merge(var.common_tags, {
    module = module.network.name
  })
}

resource "aws_security_group" "app" {
  name   = "${var.project_name}-app"
  vpc_id = module.network.vpc_id

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [module.network.vpc_cidr_block]
  }
}
