#!/usr/bin/env python3
"""
🌉 BRIDGE ORCHESTRATION SYSTEM
Coordinates Terminal PC ↔ Local AI Agency ↔ Cloud AI ↔ Global Website
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import json
import queue
import threading
from datetime import datetime
from typing import Dict, List, Any
import time

app = Flask(__name__)
CORS(app)

class BridgeOrchestrator:
    def __init__(self):
        self.layers = self.initialize_layers()
        self.request_queue = queue.Queue()
        self.response_queue = queue.Queue()
        self.orchestration_rules = self.load_orchestration_rules()
        self.performance_monitor = PerformanceMonitor()
        self.security_enforcer = SecurityEnforcer()
        self.request_history = []

        print("🌉 Bridge Orchestrator Initialized")

    def initialize_layers(self) -> Dict[str, str]:
        """Initialize connection endpoints for all bridge layers"""
        return {
            "local_ai_agency": "http://local-ai-agency:8080",
            "cloud_ai_integration": "http://cloud-ai-integration:8081",
            "global_website": "http://global-website:3000"
        }

    def load_orchestration_rules(self) -> Dict[str, List[str]]:
        """Load orchestration rules for request routing"""
        return {
            "privacy_sensitive": ["local_ai_agency"],
            "complex_query": ["local_ai_agency", "cloud_ai_integration"],
            "collaborative_task": ["local_ai_agency", "global_website"],
            "research_request": ["local_ai_agency", "cloud_ai_integration"]
        }

    def route_request(self, request_data: Dict[str, Any]) -> Dict[str, Any]:
        """Route a request through the appropriate layers"""
        start_time = time.time()

        # Security check
        if not self.security_enforcer.validate_request(request_data):
            return {"error": "Security validation failed", "status": "rejected"}

        # Determine routing path
        routing_path = self.determine_routing_path(request_data)

        # Process through layers
        result = self.process_through_layers(request_data, routing_path)

        # Performance tracking
        elapsed_time = time.time() - start_time
        self.performance_monitor.record_request(request_data, result, elapsed_time)

        # Store in history
        self.request_history.append({
            "request": request_data,
            "result": result,
            "routing_path": routing_path,
            "timestamp": datetime.now().isoformat(),
            "elapsed_time": elapsed_time
        })

        return result

    def determine_routing_path(self, request_data: Dict[str, Any]) -> List[str]:
        """Determine the optimal routing path for a request"""
        request_type = request_data.get("type", "general")
        sensitivity = request_data.get("sensitivity", "low")
        complexity = request_data.get("complexity", "medium")
        use_cloud = request_data.get("use_cloud", False)

        # Extract command information
        command = request_data.get("command", {})
        if isinstance(command, dict):
            original_input = command.get("original_input", "").lower()
        else:
            original_input = str(command).lower()

        # Determine if cloud augmentation is needed
        needs_cloud = (
            use_cloud or
            complexity == "high" or
            "research" in original_input or
            "gather intelligence" in original_input or
            request_type == "research"
        )

        # Simple routing logic
        if sensitivity == "high":
            return ["local_ai_agency"]
        elif needs_cloud:
            return ["local_ai_agency", "cloud_ai_integration"]
        elif request_type == "collaborative":
            return ["local_ai_agency", "global_website"]
        else:
            return ["local_ai_agency"]

    def process_through_layers(self, request_data: Dict[str, Any], routing_path: List[str]) -> Dict[str, Any]:
        """Process a request through the specified layers"""
        current_data = request_data
        layer_results = {}

        for layer_name in routing_path:
            if layer_name in self.layers:
                try:
                    result = self.call_layer(layer_name, current_data)
                    layer_results[layer_name] = result

                    # Prepare data for next layer
                    current_data = self.prepare_data_for_next_layer(current_data, result)

                except Exception as e:
                    print(f"Error calling {layer_name}: {e}")
                    layer_results[layer_name] = {
                        "error": str(e),
                        "layer": layer_name,
                        "status": "failed"
                    }

        # Synthesize final result
        final_result = self.synthesize_layer_results(layer_results, routing_path)
        return final_result

    def call_layer(self, layer_name: str, data: Dict[str, Any]) -> Dict[str, Any]:
        """Call a specific layer's API"""
        endpoint = self.layers.get(layer_name)

        if layer_name == "local_ai_agency":
            url = f"{endpoint}/api/command"
        elif layer_name == "cloud_ai_integration":
            url = f"{endpoint}/api/query"
        elif layer_name == "global_website":
            url = f"{endpoint}/api/command"
        else:
            raise ValueError(f"Unknown layer: {layer_name}")

        try:
            response = requests.post(
                url,
                json=data,
                timeout=30
            )
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            return {
                "error": f"Layer communication error: {str(e)}",
                "layer": layer_name,
                "status": "connection_failed"
            }

    def prepare_data_for_next_layer(self, current_data: Dict[str, Any], layer_result: Dict[str, Any]) -> Dict[str, Any]:
        """Prepare data for the next layer in the processing chain"""
        return {
            **current_data,
            "previous_result": layer_result,
            "layer_context": layer_result.get("context", {}),
            "confidence_so_far": layer_result.get("confidence", 0)
        }

    def synthesize_layer_results(self, layer_results: Dict[str, Any], routing_path: List[str]) -> Dict[str, Any]:
        """Synthesize results from multiple layers"""
        if not layer_results:
            return {
                "error": "No layer results to synthesize",
                "status": "failed",
                "timestamp": datetime.now().isoformat()
            }

        # Weight results by layer reliability and confidence
        layer_weights = {
            "local_ai_agency": 0.5,
            "cloud_ai_integration": 0.4,
            "global_website": 0.1
        }

        total_confidence = 0
        weighted_contents = []
        errors = []

        for layer_name, result in layer_results.items():
            if "error" in result:
                errors.append(f"{layer_name}: {result['error']}")
                continue

            confidence = result.get("confidence", 0.5)
            weight = layer_weights.get(layer_name, 0.3)

            total_confidence += confidence * weight

            # Extract content
            if "content" in result:
                content = result["content"]
                if isinstance(content, dict):
                    content = json.dumps(content, indent=2)
                weighted_contents.append({
                    "layer": layer_name,
                    "content": content,
                    "confidence": confidence
                })
            elif "synthesized_response" in result:
                weighted_contents.append({
                    "layer": layer_name,
                    "content": result["synthesized_response"],
                    "confidence": confidence
                })

        # Build final response
        if weighted_contents:
            if len(weighted_contents) == 1:
                final_content = weighted_contents[0]["content"]
            else:
                final_content = self.merge_layer_contents(weighted_contents)

            return {
                "content": final_content,
                "confidence": min(total_confidence, 1.0),
                "layers_used": routing_path,
                "layer_contributions": layer_results,
                "timestamp": datetime.now().isoformat(),
                "status": "success"
            }
        else:
            return {
                "error": "All layers failed to produce results",
                "errors": errors,
                "status": "failed",
                "timestamp": datetime.now().isoformat()
            }

    def merge_layer_contents(self, contents: List[Dict[str, Any]]) -> str:
        """Intelligently merge contents from multiple layers"""
        merged = "🌉 **Synthesized Intelligence from Partisan AI Agency**\n\n"

        for item in contents:
            layer_display = item["layer"].replace("_", " ").title()
            merged += f"### {layer_display} (Confidence: {item['confidence']:.2f})\n"
            merged += f"{item['content']}\n\n"
            merged += "---\n\n"

        return merged


class PerformanceMonitor:
    """Monitor and track system performance"""

    def __init__(self):
        self.metrics = {
            "total_requests": 0,
            "successful_requests": 0,
            "failed_requests": 0,
            "average_response_time": 0,
            "layer_performance": {}
        }
        self.request_times = []

    def record_request(self, request_data: Dict[str, Any], response: Dict[str, Any], elapsed_time: float):
        """Record metrics for a request"""
        self.metrics["total_requests"] += 1

        if response.get("status") == "success" or "content" in response:
            self.metrics["successful_requests"] += 1
        else:
            self.metrics["failed_requests"] += 1

        # Record response time
        self.request_times.append(elapsed_time)
        if self.request_times:
            self.metrics["average_response_time"] = sum(self.request_times) / len(self.request_times)

    def get_metrics(self) -> Dict[str, Any]:
        """Get current performance metrics"""
        return {
            **self.metrics,
            "error_rate": self.metrics["failed_requests"] / max(self.metrics["total_requests"], 1),
            "timestamp": datetime.now().isoformat()
        }


class SecurityEnforcer:
    """Enforce security policies"""

    def __init__(self):
        self.security_policies = {
            "data_encryption": True,
            "authentication_required": False,  # Would be True in production
            "privacy_filtering": True,
            "access_control": True
        }

    def validate_request(self, request_data: Dict[str, Any]) -> bool:
        """Validate a request against security policies"""
        # Basic validation - would be more sophisticated in production
        if not isinstance(request_data, dict):
            return False

        # Check for malicious patterns
        request_str = json.dumps(request_data)
        malicious_patterns = ["<script>", "DROP TABLE", "'; DELETE", "../../"]

        for pattern in malicious_patterns:
            if pattern in request_str:
                return False

        return True


# Initialize orchestrator
orchestrator = BridgeOrchestrator()


# API Routes

@app.route('/api/bridge/request', methods=['POST'])
def handle_bridge_request():
    """Handle bridged requests"""
    try:
        request_data = request.json
        result = orchestrator.route_request(request_data)
        return jsonify(result)
    except Exception as e:
        return jsonify({
            "error": str(e),
            "status": "error",
            "timestamp": datetime.now().isoformat()
        }), 500


@app.route('/api/bridge/status', methods=['GET'])
def bridge_status():
    """Get bridge status"""
    return jsonify({
        "status": "active",
        "layers": list(orchestrator.layers.keys()),
        "orchestration_rules": orchestrator.orchestration_rules,
        "performance": orchestrator.performance_monitor.get_metrics(),
        "timestamp": datetime.now().isoformat()
    })


@app.route('/api/bridge/history', methods=['GET'])
def request_history():
    """Get request history"""
    limit = request.args.get('limit', 10, type=int)
    return jsonify({
        "history": orchestrator.request_history[-limit:],
        "total_requests": len(orchestrator.request_history),
        "timestamp": datetime.now().isoformat()
    })


@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "service": "Partisan Intelligence Bridge Orchestrator",
        "layers_configured": len(orchestrator.layers),
        "timestamp": datetime.now().isoformat()
    })


if __name__ == '__main__':
    print("🚀 Starting Partisan Intelligence Bridge Orchestrator")
    print("=" * 60)
    print("🔧 Configured layers:")
    for layer, endpoint in orchestrator.layers.items():
        print(f"   - {layer}: {endpoint}")
    print("=" * 60)
    app.run(host='0.0.0.0', port=8082, debug=True)
