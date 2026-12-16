.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara219 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara219 demo
grafico:
	./bin/ara219 grafico > assets/grafico.svg
serve:
	./bin/ara219 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara219 grafico > /tmp/ara219-grafico-check.svg
	diff assets/grafico.svg /tmp/ara219-grafico-check.svg
	./bin/ara219 demo > /dev/null
	./bin/ara219 mural exemplo/coletivo-exemplo.json > /dev/null
clean:
	rm -rf node_modules dist
