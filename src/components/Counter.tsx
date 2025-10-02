import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

export const Counter = () => {
	const [count, setCount] = useState(0);

	return (
		<Card className="w-full h-72">
			<CardHeader>
				<CardTitle>Count:</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-col gap-4 mt-auto">
				<div className="text-9xl text-center">{count}</div>
				<Button onClick={() => setCount(count + 1)}>Increment</Button>
			</CardContent>
		</Card>
	);
};

export const CounterFallback = () => {
	return <Skeleton className="h-72 w-full" />;
};
