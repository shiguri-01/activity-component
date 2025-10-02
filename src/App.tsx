import { Activity, useState } from "react";
import { Counter, CounterFallback } from "./components/Counter";
import { Label } from "./components/ui/label";
import { Switch } from "./components/ui/switch";

function App() {
	const [showCounter, setShowCounter] = useState(true);
	return (
		<div className="min-h-svh px-8 pt-8 pb-12">
			<div className="w-full max-w-4xl mx-auto">
				<div className="px-8 flex justify-end mb-4">
					<Label>
						Show Counter
						<Switch checked={showCounter} onCheckedChange={setShowCounter} />
					</Label>
				</div>
				<div className="flex items-center justify-center gap-8 flex-wrap">
					<div className="w-full max-w-sm min-w-3xs">
						<div className="font-bold text-xl mb-2">Activity Component</div>
						<Activity mode={showCounter ? "visible" : "hidden"}>
							<Counter />
						</Activity>
						{!showCounter && <CounterFallback />}
					</div>
					<div className="w-full max-w-sm min-w-3xs">
						<div className="font-bold text-xl mb-2">And Operator</div>
						{showCounter && <Counter />}
						{!showCounter && <CounterFallback />}
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;
