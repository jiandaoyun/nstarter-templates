docker-build:
	docker buildx build --platform linux/amd64 --file ci/Dockerfile --tag "$(FC_IMAGE)" --load .

deploy: docker-build
	docker push "$(FC_IMAGE)"
	s deploy -t s.yaml

.PHONY: docker-build deploy
