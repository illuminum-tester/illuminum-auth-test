# illuminum-auth-test

## Webhook retry simulator

See how a delivery ends when an endpoint responds with different HTTP statuses.
The simulator uses local examples. It sends no requests and waits for no timers.

Run `python3 -m http.server 8080 --bind 127.0.0.1` in the project directory
and open [the simulator](http://127.0.0.1:8080/). Run `node --test` for the
policy tests. No dependencies are required.
