"use client";
import dynamic from "next/dynamic";

const LeafletMap = dynamic(() => import("@/components/LeafletMap/LeafletMap"), {
  ssr: false,
});

export default function DynamicMap(props) {
  return <LeafletMap {...props} />;
}