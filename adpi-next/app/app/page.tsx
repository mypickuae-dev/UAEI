import { Suspense } from "react";
import Portal from "../../components/Portal";
export default function AppPage() { return <Suspense fallback={<div className="portal-loading">Loading ADPI…</div>}><Portal /></Suspense>; }
