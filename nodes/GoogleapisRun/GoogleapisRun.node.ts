import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { projectsDescription } from './resources/projects';

export class GoogleapisRun implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Run',
		name: 'N8nDevGoogleapisRun',
		icon: { light: 'file:./googleapis-run.png', dark: 'file:./googleapis-run.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Deploy and manage auto-scaling container images via Cloud Run Admin API v1 (Knative Serving) and v2.',
		defaults: { name: 'Googleapis Run' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisRunApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Projects",
					"value": "Projects",
					"description": ""
				}
			],
			"default": ""
		},
		...projectsDescription
		],
	};
}
