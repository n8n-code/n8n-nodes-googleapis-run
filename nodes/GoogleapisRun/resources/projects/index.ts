import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Run Projects Locations Services Revisions Delete",
					"value": "Run Projects Locations Services Revisions Delete",
					"action": "Run Projects Locations Services Revisions Delete",
					"description": "Deletes a Revision.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v2/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Run Projects Locations Services Revisions Get",
					"value": "Run Projects Locations Services Revisions Get",
					"action": "Run Projects Locations Services Revisions Get",
					"description": "Gets information about a Revision.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Run Projects Locations Services Patch",
					"value": "Run Projects Locations Services Patch",
					"action": "Run Projects Locations Services Patch",
					"description": "Updates a Service.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v2/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Run Projects Locations Operations List",
					"value": "Run Projects Locations Operations List",
					"action": "Run Projects Locations Operations List",
					"description": "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/{{$parameter[\"name\"]}}/operations"
						}
					}
				},
				{
					"name": "Run Projects Locations Jobs Run",
					"value": "Run Projects Locations Jobs Run",
					"action": "Run Projects Locations Jobs Run",
					"description": "Triggers creation of a new Execution of this Job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/{{$parameter[\"name\"]}}:run"
						}
					}
				},
				{
					"name": "Run Projects Locations Operations Wait",
					"value": "Run Projects Locations Operations Wait",
					"action": "Run Projects Locations Operations Wait",
					"description": "Waits until the specified long-running operation is done or reaches at most a specified timeout, returning the latest state. If the operation is already done, the latest state is immediately returned. If the timeout specified is greater than the default HTTP/RPC timeout, the HTTP/RPC timeout is used. If the server does not support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Note that this method is on a best-effort basis. It may return the latest state before the specified timeout (including immediately), meaning even an immediate response is no guarantee that the operation is done.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/{{$parameter[\"name\"]}}:wait"
						}
					}
				},
				{
					"name": "Run Projects Locations Jobs Executions List",
					"value": "Run Projects Locations Jobs Executions List",
					"action": "Run Projects Locations Jobs Executions List",
					"description": "Lists Executions from a Job.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/{{$parameter[\"parent\"]}}/executions"
						}
					}
				},
				{
					"name": "Run Projects Locations Jobs List",
					"value": "Run Projects Locations Jobs List",
					"action": "Run Projects Locations Jobs List",
					"description": "Lists Jobs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/{{$parameter[\"parent\"]}}/jobs"
						}
					}
				},
				{
					"name": "Run Projects Locations Jobs Create",
					"value": "Run Projects Locations Jobs Create",
					"action": "Run Projects Locations Jobs Create",
					"description": "Creates a Job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/{{$parameter[\"parent\"]}}/jobs"
						}
					}
				},
				{
					"name": "Run Projects Locations Services Revisions List",
					"value": "Run Projects Locations Services Revisions List",
					"action": "Run Projects Locations Services Revisions List",
					"description": "Lists Revisions from a given Service, or from a given location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/{{$parameter[\"parent\"]}}/revisions"
						}
					}
				},
				{
					"name": "Run Projects Locations Services List",
					"value": "Run Projects Locations Services List",
					"action": "Run Projects Locations Services List",
					"description": "Lists Services.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/{{$parameter[\"parent\"]}}/services"
						}
					}
				},
				{
					"name": "Run Projects Locations Services Create",
					"value": "Run Projects Locations Services Create",
					"action": "Run Projects Locations Services Create",
					"description": "Creates a new Service in a given project and location.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/{{$parameter[\"parent\"]}}/services"
						}
					}
				},
				{
					"name": "Run Projects Locations Jobs Executions Tasks List",
					"value": "Run Projects Locations Jobs Executions Tasks List",
					"action": "Run Projects Locations Jobs Executions Tasks List",
					"description": "Lists Tasks from an Execution of a Job.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/{{$parameter[\"parent\"]}}/tasks"
						}
					}
				},
				{
					"name": "Run Projects Locations Services Get Iam Policy",
					"value": "Run Projects Locations Services Get Iam Policy",
					"action": "Run Projects Locations Services Get Iam Policy",
					"description": "Gets the IAM Access Control policy currently in effect for the given Cloud Run Service. This result does not include any inherited policies.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v2/{{$parameter[\"resource\"]}}:getIamPolicy"
						}
					}
				},
				{
					"name": "Run Projects Locations Services Set Iam Policy",
					"value": "Run Projects Locations Services Set Iam Policy",
					"action": "Run Projects Locations Services Set Iam Policy",
					"description": "Sets the IAM Access control policy for the specified Service. Overwrites any existing policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/{{$parameter[\"resource\"]}}:setIamPolicy"
						}
					}
				},
				{
					"name": "Run Projects Locations Services Test Iam Permissions",
					"value": "Run Projects Locations Services Test Iam Permissions",
					"action": "Run Projects Locations Services Test Iam Permissions",
					"description": "Returns permissions that a caller has on the specified Project. There are no permissions required for making this API call.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v2/{{$parameter[\"resource\"]}}:testIamPermissions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v2/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The name of the Revision to delete. Format: projects/{project}/locations/{location}/services/{service}/revisions/{revision}",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions Delete"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"description": "A system-generated fingerprint for this version of the resource. This may be used to detect modification conflict during updates.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "etag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions Delete"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "validateOnly",
			"description": "Indicates that the request should be validated without actually deleting any resources.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "validateOnly",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The full name of the Revision. Format: projects/{project}/locations/{location}/services/{service}/revisions/{revision}",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v2/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Allow Missing",
			"name": "allowMissing",
			"description": "This field is currently not used by Cloud Run; setting it does not have any effect.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "allowMissing",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "validateOnly",
			"description": "Indicates that the request should be validated and default values populated, without persisting the request or updating any resources.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "validateOnly",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Annotations",
			"name": "annotations",
			"type": "json",
			"default": "{}",
			"description": "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
			"routing": {
				"send": {
					"property": "annotations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Binary Authorization",
			"name": "binaryAuthorization",
			"type": "json",
			"default": "{}",
			"description": "Settings for Binary Authorization feature.",
			"routing": {
				"send": {
					"property": "binaryAuthorization",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Client",
			"name": "client",
			"type": "string",
			"default": "",
			"description": "Arbitrary identifier for the API client.",
			"routing": {
				"send": {
					"property": "client",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Client Version",
			"name": "clientVersion",
			"type": "string",
			"default": "",
			"description": "Arbitrary version identifier for the API client.",
			"routing": {
				"send": {
					"property": "clientVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Conditions",
			"name": "conditions",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "conditions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The creation time.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Creator",
			"name": "creator",
			"type": "string",
			"default": "",
			"description": "Output only. Email address of the authenticated creator.",
			"routing": {
				"send": {
					"property": "creator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Delete Time",
			"name": "deleteTime",
			"type": "string",
			"default": "",
			"description": "Output only. The deletion time.",
			"routing": {
				"send": {
					"property": "deleteTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "User-provided description of the Service. This field currently has a 512-character limit.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Expire Time",
			"name": "expireTime",
			"type": "string",
			"default": "",
			"description": "Output only. For a deleted resource, the time after which it will be permamently deleted.",
			"routing": {
				"send": {
					"property": "expireTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Generation",
			"name": "generation",
			"type": "string",
			"default": "",
			"description": "Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.",
			"routing": {
				"send": {
					"property": "generation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Ingress",
			"name": "ingress",
			"type": "options",
			"default": "INGRESS_TRAFFIC_UNSPECIFIED",
			"description": "Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.",
			"options": [
				{
					"name": "INGRESS TRAFFIC UNSPECIFIED",
					"value": "INGRESS_TRAFFIC_UNSPECIFIED"
				},
				{
					"name": "INGRESS TRAFFIC ALL",
					"value": "INGRESS_TRAFFIC_ALL"
				},
				{
					"name": "INGRESS TRAFFIC INTERNAL ONLY",
					"value": "INGRESS_TRAFFIC_INTERNAL_ONLY"
				},
				{
					"name": "INGRESS TRAFFIC INTERNAL LOAD BALANCER",
					"value": "INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER"
				}
			],
			"routing": {
				"send": {
					"property": "ingress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "Map of string keys and values that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Last Modifier",
			"name": "lastModifier",
			"type": "string",
			"default": "",
			"description": "Output only. Email address of the last authenticated modifier.",
			"routing": {
				"send": {
					"property": "lastModifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Latest Created Revision",
			"name": "latestCreatedRevision",
			"type": "string",
			"default": "",
			"description": "Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "latestCreatedRevision",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Latest Ready Revision",
			"name": "latestReadyRevision",
			"type": "string",
			"default": "",
			"description": "Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "latestReadyRevision",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Launch Stage",
			"name": "launchStage",
			"type": "options",
			"default": "LAUNCH_STAGE_UNSPECIFIED",
			"description": "The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.",
			"options": [
				{
					"name": "LAUNCH STAGE UNSPECIFIED",
					"value": "LAUNCH_STAGE_UNSPECIFIED"
				},
				{
					"name": "UNIMPLEMENTED",
					"value": "UNIMPLEMENTED"
				},
				{
					"name": "PRELAUNCH",
					"value": "PRELAUNCH"
				},
				{
					"name": "EARLY ACCESS",
					"value": "EARLY_ACCESS"
				},
				{
					"name": "ALPHA",
					"value": "ALPHA"
				},
				{
					"name": "BETA",
					"value": "BETA"
				},
				{
					"name": "GA",
					"value": "GA"
				},
				{
					"name": "DEPRECATED",
					"value": "DEPRECATED"
				}
			],
			"routing": {
				"send": {
					"property": "launchStage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Observed Generation",
			"name": "observedGeneration",
			"type": "string",
			"default": "",
			"description": "Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.",
			"routing": {
				"send": {
					"property": "observedGeneration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Reconciling",
			"name": "reconciling",
			"type": "boolean",
			"default": true,
			"description": "Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.",
			"routing": {
				"send": {
					"property": "reconciling",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Satisfies Pzs",
			"name": "satisfiesPzs",
			"type": "boolean",
			"default": true,
			"description": "Output only. Reserved for future use.",
			"routing": {
				"send": {
					"property": "satisfiesPzs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Template",
			"name": "template",
			"type": "json",
			"default": "{\n  \"containers\": [\n    {\n      \"args\": [\n        null\n      ],\n      \"command\": [\n        null\n      ],\n      \"env\": [\n        {\n          \"valueSource\": {\n            \"secretKeyRef\": {}\n          }\n        }\n      ],\n      \"livenessProbe\": {\n        \"grpc\": {},\n        \"httpGet\": {\n          \"httpHeaders\": [\n            {}\n          ]\n        },\n        \"tcpSocket\": {}\n      },\n      \"ports\": [\n        {}\n      ],\n      \"resources\": {},\n      \"startupProbe\": {},\n      \"volumeMounts\": [\n        {}\n      ]\n    }\n  ],\n  \"scaling\": {},\n  \"volumes\": [\n    {\n      \"cloudSqlInstance\": {\n        \"instances\": [\n          null\n        ]\n      },\n      \"secret\": {\n        \"items\": [\n          {}\n        ]\n      }\n    }\n  ],\n  \"vpcAccess\": {}\n}",
			"description": "RevisionTemplate describes the data a revision should have when created from a template.",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Terminal Condition",
			"name": "terminalCondition",
			"type": "json",
			"default": "{}",
			"description": "Defines a status condition for a resource.",
			"routing": {
				"send": {
					"property": "terminalCondition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Traffic",
			"name": "traffic",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.",
			"routing": {
				"send": {
					"property": "traffic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Traffic Statuses",
			"name": "trafficStatuses",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "trafficStatuses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Uid",
			"name": "uid",
			"type": "string",
			"default": "",
			"description": "Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.",
			"routing": {
				"send": {
					"property": "uid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last-modified time.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"type": "string",
			"default": "",
			"description": "Output only. The main URI in which this Service is serving traffic.",
			"routing": {
				"send": {
					"property": "uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/{name}/operations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. To query for all of the operations for a project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. A filter for matching the completed or in-progress operations. The supported formats of *filter* are: To query for only completed operations: done:true To query for only ongoing operations: done:false Must be empty to query for all of the latest operations for the given parent project.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "The maximum number of records that should be returned. Requested page size cannot exceed 100. If not set or set to less than or equal to 0, the default page size is 100. .",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Token identifying which result to start with, which is returned by a previous list call.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Operations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/{name}:run",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Run"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The full name of the Job. Format: projects/{project}/locations/{location}/jobs/{job}, where {project} can be project id or number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Run"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Run"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "validateOnly",
			"type": "boolean",
			"default": true,
			"description": "Indicates that the request should be validated without actually deleting any resources.",
			"routing": {
				"send": {
					"property": "validateOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Run"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/{name}:wait",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Operations Wait"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the operation resource to wait on.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Operations Wait"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "timeout",
			"type": "string",
			"default": "",
			"description": "The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.",
			"routing": {
				"send": {
					"property": "timeout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Operations Wait"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/{parent}/executions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The Execution from which the Executions should be listed. To list all Executions across Jobs, use \"-\" instead of Job name. Format: projects/{project}/locations/{location}/jobs/{job}, where {project} can be project id or number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Maximum number of Executions to return in this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token received from a previous call to ListExecutions. All other parameters must match.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions List"
					]
				}
			}
		},
		{
			"displayName": "Show Deleted",
			"name": "showDeleted",
			"description": "If true, returns deleted (but unexpired) resources along with active ones.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showDeleted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions List"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/{parent}/jobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The location and project to list resources on. Format: projects/{project}/locations/{location}, where {project} can be project id or number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Maximum number of Jobs to return in this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token received from a previous call to ListJobs. All other parameters must match.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs List"
					]
				}
			}
		},
		{
			"displayName": "Show Deleted",
			"name": "showDeleted",
			"description": "If true, returns deleted (but unexpired) resources along with active ones.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showDeleted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs List"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/{parent}/jobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The location and project in which this Job should be created. Format: projects/{project}/locations/{location}, where {project} can be project id or number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "jobId",
			"description": "Required. The unique identifier for the Job. The name of the job becomes {parent}/jobs/{job_id}.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "jobId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "validateOnly",
			"description": "Indicates that the request should be validated and default values populated, without persisting the request or creating any resources.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "validateOnly",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Annotations",
			"name": "annotations",
			"type": "json",
			"default": "{}",
			"description": "KRM-style annotations for the resource. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected on new resources. All system annotations in v1 now have a corresponding field in v2 Job. This field follows Kubernetes annotations' namespacing, limits, and rules.",
			"routing": {
				"send": {
					"property": "annotations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Binary Authorization",
			"name": "binaryAuthorization",
			"type": "json",
			"default": "{}",
			"description": "Settings for Binary Authorization feature.",
			"routing": {
				"send": {
					"property": "binaryAuthorization",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Client",
			"name": "client",
			"type": "string",
			"default": "",
			"description": "Arbitrary identifier for the API client.",
			"routing": {
				"send": {
					"property": "client",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Client Version",
			"name": "clientVersion",
			"type": "string",
			"default": "",
			"description": "Arbitrary version identifier for the API client.",
			"routing": {
				"send": {
					"property": "clientVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Conditions",
			"name": "conditions",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Job does not reach its desired state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "conditions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The creation time.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Creator",
			"name": "creator",
			"type": "string",
			"default": "",
			"description": "Output only. Email address of the authenticated creator.",
			"routing": {
				"send": {
					"property": "creator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Delete Time",
			"name": "deleteTime",
			"type": "string",
			"default": "",
			"description": "Output only. The deletion time.",
			"routing": {
				"send": {
					"property": "deleteTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Execution Count",
			"name": "executionCount",
			"type": "number",
			"default": 0,
			"description": "Output only. Number of executions created for this job.",
			"routing": {
				"send": {
					"property": "executionCount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Expire Time",
			"name": "expireTime",
			"type": "string",
			"default": "",
			"description": "Output only. For a deleted resource, the time after which it will be permamently deleted.",
			"routing": {
				"send": {
					"property": "expireTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Generation",
			"name": "generation",
			"type": "string",
			"default": "",
			"description": "Output only. A number that monotonically increases every time the user modifies the desired state.",
			"routing": {
				"send": {
					"property": "generation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "KRM-style labels for the resource. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Job.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Last Modifier",
			"name": "lastModifier",
			"type": "string",
			"default": "",
			"description": "Output only. Email address of the last authenticated modifier.",
			"routing": {
				"send": {
					"property": "lastModifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Latest Created Execution",
			"name": "latestCreatedExecution",
			"type": "json",
			"default": "{}",
			"description": "Reference to an Execution. Use /Executions.GetExecution with the given name to get full execution including the latest status.",
			"routing": {
				"send": {
					"property": "latestCreatedExecution",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Launch Stage",
			"name": "launchStage",
			"type": "options",
			"default": "LAUNCH_STAGE_UNSPECIFIED",
			"description": "The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.",
			"options": [
				{
					"name": "LAUNCH STAGE UNSPECIFIED",
					"value": "LAUNCH_STAGE_UNSPECIFIED"
				},
				{
					"name": "UNIMPLEMENTED",
					"value": "UNIMPLEMENTED"
				},
				{
					"name": "PRELAUNCH",
					"value": "PRELAUNCH"
				},
				{
					"name": "EARLY ACCESS",
					"value": "EARLY_ACCESS"
				},
				{
					"name": "ALPHA",
					"value": "ALPHA"
				},
				{
					"name": "BETA",
					"value": "BETA"
				},
				{
					"name": "GA",
					"value": "GA"
				},
				{
					"name": "DEPRECATED",
					"value": "DEPRECATED"
				}
			],
			"routing": {
				"send": {
					"property": "launchStage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The fully qualified name of this Job. Format: projects/{project}/locations/{location}/jobs/{job}",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Observed Generation",
			"name": "observedGeneration",
			"type": "string",
			"default": "",
			"description": "Output only. The generation of this Job. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "observedGeneration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Reconciling",
			"name": "reconciling",
			"type": "boolean",
			"default": true,
			"description": "Output only. Returns true if the Job is currently being acted upon by the system to bring it into the desired state. When a new Job is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Job to the desired state. This process is called reconciliation. While reconciliation is in process, `observed_generation` and `latest_succeeded_execution`, will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the state matches the Job, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `observed_generation` and `generation`, `latest_succeeded_execution` and `latest_created_execution`. If reconciliation failed, `observed_generation` and `latest_succeeded_execution` will have the state of the last succeeded execution or empty for newly created Job. Additional information on the failure can be found in `terminal_condition` and `conditions`.",
			"routing": {
				"send": {
					"property": "reconciling",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Satisfies Pzs",
			"name": "satisfiesPzs",
			"type": "boolean",
			"default": true,
			"description": "Output only. Reserved for future use.",
			"routing": {
				"send": {
					"property": "satisfiesPzs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Template",
			"name": "template",
			"type": "json",
			"default": "{\n  \"template\": {\n    \"containers\": [\n      {\n        \"args\": [\n          null\n        ],\n        \"command\": [\n          null\n        ],\n        \"env\": [\n          {\n            \"valueSource\": {\n              \"secretKeyRef\": {}\n            }\n          }\n        ],\n        \"livenessProbe\": {\n          \"grpc\": {},\n          \"httpGet\": {\n            \"httpHeaders\": [\n              {}\n            ]\n          },\n          \"tcpSocket\": {}\n        },\n        \"ports\": [\n          {}\n        ],\n        \"resources\": {},\n        \"startupProbe\": {},\n        \"volumeMounts\": [\n          {}\n        ]\n      }\n    ],\n    \"volumes\": [\n      {\n        \"cloudSqlInstance\": {\n          \"instances\": [\n            null\n          ]\n        },\n        \"secret\": {\n          \"items\": [\n            {}\n          ]\n        }\n      }\n    ],\n    \"vpcAccess\": {}\n  }\n}",
			"description": "ExecutionTemplate describes the data an execution should have when created from a template.",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Terminal Condition",
			"name": "terminalCondition",
			"type": "json",
			"default": "{}",
			"description": "Defines a status condition for a resource.",
			"routing": {
				"send": {
					"property": "terminalCondition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Uid",
			"name": "uid",
			"type": "string",
			"default": "",
			"description": "Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.",
			"routing": {
				"send": {
					"property": "uid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last-modified time.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/{parent}/revisions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The Service from which the Revisions should be listed. To list all Revisions across Services, use \"-\" instead of Service name. Format: projects/{project}/locations/{location}/services/{service}",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Maximum number of revisions to return in this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token received from a previous call to ListRevisions. All other parameters must match.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions List"
					]
				}
			}
		},
		{
			"displayName": "Show Deleted",
			"name": "showDeleted",
			"description": "If true, returns deleted (but unexpired) resources along with active ones.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showDeleted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Revisions List"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/{parent}/services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The location and project to list resources on. Location must be a valid Google Cloud region, and cannot be the \"-\" wildcard. Format: projects/{project}/locations/{location}, where {project} can be project id or number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Maximum number of Services to return in this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token received from a previous call to ListServices. All other parameters must match.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services List"
					]
				}
			}
		},
		{
			"displayName": "Show Deleted",
			"name": "showDeleted",
			"description": "If true, returns deleted (but unexpired) resources along with active ones.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showDeleted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services List"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/{parent}/services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The location and project in which this service should be created. Format: projects/{project}/locations/{location}, where {project} can be project id or number. Only lowercase characters, digits, and hyphens.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "serviceId",
			"description": "Required. The unique identifier for the Service. It must begin with letter, and cannot end with hyphen; must contain fewer than 50 characters. The name of the service becomes {parent}/services/{service_id}.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "serviceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "validateOnly",
			"description": "Indicates that the request should be validated and default values populated, without persisting the request or creating any resources.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "validateOnly",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Annotations",
			"name": "annotations",
			"type": "json",
			"default": "{}",
			"description": "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
			"routing": {
				"send": {
					"property": "annotations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Binary Authorization",
			"name": "binaryAuthorization",
			"type": "json",
			"default": "{}",
			"description": "Settings for Binary Authorization feature.",
			"routing": {
				"send": {
					"property": "binaryAuthorization",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Client",
			"name": "client",
			"type": "string",
			"default": "",
			"description": "Arbitrary identifier for the API client.",
			"routing": {
				"send": {
					"property": "client",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Client Version",
			"name": "clientVersion",
			"type": "string",
			"default": "",
			"description": "Arbitrary version identifier for the API client.",
			"routing": {
				"send": {
					"property": "clientVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Conditions",
			"name": "conditions",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "conditions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The creation time.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Creator",
			"name": "creator",
			"type": "string",
			"default": "",
			"description": "Output only. Email address of the authenticated creator.",
			"routing": {
				"send": {
					"property": "creator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Delete Time",
			"name": "deleteTime",
			"type": "string",
			"default": "",
			"description": "Output only. The deletion time.",
			"routing": {
				"send": {
					"property": "deleteTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "User-provided description of the Service. This field currently has a 512-character limit.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Expire Time",
			"name": "expireTime",
			"type": "string",
			"default": "",
			"description": "Output only. For a deleted resource, the time after which it will be permamently deleted.",
			"routing": {
				"send": {
					"property": "expireTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Generation",
			"name": "generation",
			"type": "string",
			"default": "",
			"description": "Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.",
			"routing": {
				"send": {
					"property": "generation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Ingress",
			"name": "ingress",
			"type": "options",
			"default": "INGRESS_TRAFFIC_UNSPECIFIED",
			"description": "Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.",
			"options": [
				{
					"name": "INGRESS TRAFFIC UNSPECIFIED",
					"value": "INGRESS_TRAFFIC_UNSPECIFIED"
				},
				{
					"name": "INGRESS TRAFFIC ALL",
					"value": "INGRESS_TRAFFIC_ALL"
				},
				{
					"name": "INGRESS TRAFFIC INTERNAL ONLY",
					"value": "INGRESS_TRAFFIC_INTERNAL_ONLY"
				},
				{
					"name": "INGRESS TRAFFIC INTERNAL LOAD BALANCER",
					"value": "INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER"
				}
			],
			"routing": {
				"send": {
					"property": "ingress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "{}",
			"description": "Map of string keys and values that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Last Modifier",
			"name": "lastModifier",
			"type": "string",
			"default": "",
			"description": "Output only. Email address of the last authenticated modifier.",
			"routing": {
				"send": {
					"property": "lastModifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Latest Created Revision",
			"name": "latestCreatedRevision",
			"type": "string",
			"default": "",
			"description": "Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "latestCreatedRevision",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Latest Ready Revision",
			"name": "latestReadyRevision",
			"type": "string",
			"default": "",
			"description": "Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "latestReadyRevision",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Launch Stage",
			"name": "launchStage",
			"type": "options",
			"default": "LAUNCH_STAGE_UNSPECIFIED",
			"description": "The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.",
			"options": [
				{
					"name": "LAUNCH STAGE UNSPECIFIED",
					"value": "LAUNCH_STAGE_UNSPECIFIED"
				},
				{
					"name": "UNIMPLEMENTED",
					"value": "UNIMPLEMENTED"
				},
				{
					"name": "PRELAUNCH",
					"value": "PRELAUNCH"
				},
				{
					"name": "EARLY ACCESS",
					"value": "EARLY_ACCESS"
				},
				{
					"name": "ALPHA",
					"value": "ALPHA"
				},
				{
					"name": "BETA",
					"value": "BETA"
				},
				{
					"name": "GA",
					"value": "GA"
				},
				{
					"name": "DEPRECATED",
					"value": "DEPRECATED"
				}
			],
			"routing": {
				"send": {
					"property": "launchStage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Observed Generation",
			"name": "observedGeneration",
			"type": "string",
			"default": "",
			"description": "Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.",
			"routing": {
				"send": {
					"property": "observedGeneration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Reconciling",
			"name": "reconciling",
			"type": "boolean",
			"default": true,
			"description": "Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.",
			"routing": {
				"send": {
					"property": "reconciling",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Satisfies Pzs",
			"name": "satisfiesPzs",
			"type": "boolean",
			"default": true,
			"description": "Output only. Reserved for future use.",
			"routing": {
				"send": {
					"property": "satisfiesPzs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Template",
			"name": "template",
			"type": "json",
			"default": "{\n  \"containers\": [\n    {\n      \"args\": [\n        null\n      ],\n      \"command\": [\n        null\n      ],\n      \"env\": [\n        {\n          \"valueSource\": {\n            \"secretKeyRef\": {}\n          }\n        }\n      ],\n      \"livenessProbe\": {\n        \"grpc\": {},\n        \"httpGet\": {\n          \"httpHeaders\": [\n            {}\n          ]\n        },\n        \"tcpSocket\": {}\n      },\n      \"ports\": [\n        {}\n      ],\n      \"resources\": {},\n      \"startupProbe\": {},\n      \"volumeMounts\": [\n        {}\n      ]\n    }\n  ],\n  \"scaling\": {},\n  \"volumes\": [\n    {\n      \"cloudSqlInstance\": {\n        \"instances\": [\n          null\n        ]\n      },\n      \"secret\": {\n        \"items\": [\n          {}\n        ]\n      }\n    }\n  ],\n  \"vpcAccess\": {}\n}",
			"description": "RevisionTemplate describes the data a revision should have when created from a template.",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Terminal Condition",
			"name": "terminalCondition",
			"type": "json",
			"default": "{}",
			"description": "Defines a status condition for a resource.",
			"routing": {
				"send": {
					"property": "terminalCondition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Traffic",
			"name": "traffic",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.",
			"routing": {
				"send": {
					"property": "traffic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Traffic Statuses",
			"name": "trafficStatuses",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.",
			"routing": {
				"send": {
					"property": "trafficStatuses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Uid",
			"name": "uid",
			"type": "string",
			"default": "",
			"description": "Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.",
			"routing": {
				"send": {
					"property": "uid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Update Time",
			"name": "updateTime",
			"type": "string",
			"default": "",
			"description": "Output only. The last-modified time.",
			"routing": {
				"send": {
					"property": "updateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"type": "string",
			"default": "",
			"description": "Output only. The main URI in which this Service is serving traffic.",
			"routing": {
				"send": {
					"property": "uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/{parent}/tasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The Execution from which the Tasks should be listed. To list all Tasks across Executions of a Job, use \"-\" instead of Execution name. To list all Tasks across Jobs, use \"-\" instead of Job name. Format: projects/{project}/locations/{location}/jobs/{job}/executions/{execution}",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Maximum number of Tasks to return in this call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A page token received from a previous call to ListTasks. All other parameters must match.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Show Deleted",
			"name": "showDeleted",
			"description": "If true, returns deleted (but unexpired) resources along with active ones.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showDeleted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Jobs Executions Tasks List"
					]
				}
			}
		},
		{
			"displayName": "GET /v2/{resource}:getIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Options Requested Policy Version",
			"name": "options-requestedPolicyVersion",
			"description": "Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "options.requestedPolicyVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/{resource}:setIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being specified. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy",
			"name": "policy",
			"type": "json",
			"default": "{\n  \"auditConfigs\": [\n    {\n      \"auditLogConfigs\": [\n        {\n          \"exemptedMembers\": [\n            null\n          ]\n        }\n      ]\n    }\n  ],\n  \"bindings\": [\n    {\n      \"condition\": {},\n      \"members\": [\n        null\n      ]\n    }\n  ]\n}",
			"description": "An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { \"bindings\": [ { \"role\": \"roles/resourcemanager.organizationAdmin\", \"members\": [ \"user:mike@example.com\", \"group:admins@example.com\", \"domain:google.com\", \"serviceAccount:my-project-id@appspot.gserviceaccount.com\" ] }, { \"role\": \"roles/resourcemanager.organizationViewer\", \"members\": [ \"user:eve@example.com\" ], \"condition\": { \"title\": \"expirable access\", \"description\": \"Does not grant access after Sep 2020\", \"expression\": \"request.time < timestamp('2020-10-01T00:00:00.000Z')\", } } ], \"etag\": \"BwWWja0YfJA=\", \"version\": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp('2020-10-01T00:00:00.000Z') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).",
			"routing": {
				"send": {
					"property": "policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"type": "string",
			"default": "",
			"description": "OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: \"bindings, etag\"`",
			"routing": {
				"send": {
					"property": "updateMask",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v2/{resource}:testIamPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy detail is being requested. See [Resource names](https://cloud.google.com/apis/design/resource_names) for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Run Projects Locations Services Test Iam Permissions"
					]
				}
			}
		},
];
