import React from "react";
import { useTracker } from "../context/TrackerContext";

export default function Toast() {
  const { toastMsg, toastVisible } = useTracker();
  return <div className={`toast ${toastVisible ? "show" : ""}`}>{toastMsg}</div>;
}
