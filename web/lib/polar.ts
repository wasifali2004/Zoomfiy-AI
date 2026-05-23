import { Polar } from "@polar-sh/sdk";

let polarClient: Polar | null = null;

export function getPolarClient() {
	const accessToken = process.env.POLAR_ACCESS_TOKEN;

	if (!accessToken) {
		throw new Error("POLAR_ACCESS_TOKEN is not configured");
	}

	polarClient ??= new Polar({ accessToken });
	return polarClient;
}

export function getRequiredEnv(name: string) {
	const value = process.env[name];

	if (!value) {
		throw new Error(`${name} is not configured`);
	}

	return value;
}

export function getBaseUrl(fallback: string) {
	const configured = process.env.NEXT_PUBLIC_BASE_URL;

	return (configured || fallback).replace(/\/$/, "");
}
