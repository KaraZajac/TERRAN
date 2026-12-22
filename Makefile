.PHONY: sources schedules simulator simulate check

# Validate sources/*.yaml and regenerate SOURCES.md.
sources:
	python3 tools/build_sources.py

# Check the numbers in the Articles and regenerate Schedules 1 and 2.
schedules:
	python3 tools/build_schedules.py

# Give the simulator the Charter's current numbers, and rebuild its page.
simulator:
	python3 tools/build_simulator.py

# Test the simulator, run every experiment, and rebuild its page (needs Node 20 or later).
simulate: simulator
	node --test simulator/test/*.test.mjs
	node simulator/run.mjs
	python3 tools/build_simulator.py

# Validate everything, fail if a generated file is out of date, and check links.
check:
	python3 tools/build_sources.py --check
	python3 tools/build_schedules.py --check
	python3 tools/build_simulator.py --check
	python3 tools/check_links.py
