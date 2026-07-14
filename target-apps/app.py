from flask import Flask, jsonify
import random
import time

# Datadog Tracing
from ddtrace import patch_all, tracer

patch_all()

app = Flask(__name__)

@app.route("/")
def home():

    with tracer.trace("home.request") as span:

        span.set_tag("service", "mock-target-app")

        time.sleep(random.uniform(0.02, 0.06))

        return jsonify({
            "message": "Mock Application Running"
        })


@app.route("/api/products")
def products():

    with tracer.trace("database.query") as span:

        span.set_tag("db.system", "sqlite")

        delay = random.uniform(0.1, 0.25)

        time.sleep(delay)

        products = [
            {
                "id": 1,
                "name": "Laptop",
                "price": 65000
            },
            {
                "id": 2,
                "name": "Mouse",
                "price": 1200
            },
            {
                "id": 3,
                "name": "Keyboard",
                "price": 2500
            }
        ]

        return jsonify(products)


@app.route("/api/health")
def health():

    return jsonify({
        "status": "healthy",
        "service": "mock-target-app"
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)