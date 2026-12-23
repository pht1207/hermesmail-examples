"""Run with Python 3.10 or later. No external packages required."""
import argparse
import json
import os
import sys
from http.client import HTTPSConnection, HTTPException


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--send", action="store_true")
    args = parser.parse_args()
    if not args.send:
        print("Dry run. Add --send to make a sandbox request.")
        return 0

    key = os.environ.get("HERMESMAIL_API_KEY")
    if not key:
        print("Set HERMESMAIL_API_KEY first.", file=sys.stderr)
        return 1
    payload = {
        "from": "onboarding@sandbox.hermesmail.app",
        "to": ["delivered@test.hermesmail.app"],
        "subject": "Report complete",
        "text": "Your Python sandbox job finished.",
    }
    connection = HTTPSConnection("api.hermesmail.app", timeout=10)
    try:
        connection.request("POST", "/emails", json.dumps(payload), {
            "Authorization": "Bearer " + key,
            "Content-Type": "application/json",
        })
        response = connection.getresponse()
        if response.status != 200:
            print(f"Hermesmail HTTP {response.status}", file=sys.stderr)
            return 1
        data = json.load(response)
        if not isinstance(data, dict) or not isinstance(data.get("id"), str) or not data["id"]:
            print("No message ID received.", file=sys.stderr)
            return 1
        print(data["id"])
        return 0
    except (OSError, HTTPException, ValueError):
        print("Check the email log before retrying.", file=sys.stderr)
        return 1
    finally:
        connection.close()


if __name__ == "__main__":
    sys.exit(main())
