export type CameraKind =
  | "demo"
  | "usb"
  | "ip-snapshot"
  | "ip-mjpeg"
  | "ip-hls";

export type VehicleType =
  | "sedan"
  | "suv"
  | "truck"
  | "van"
  | "motorcycle"
  | "bus";

export type SceneId =
  | "gate"
  | "street"
  | "lot"
  | "intersection"
  | "alley"
  | "drive";

export type Camera = {
  id: string;
  name: string;
  kind: CameraKind;
  location: string;
  x: number;
  y: number;
  heading: number;
  fov: number;
  online: boolean;
  scene: SceneId;
  url?: string;
  deviceId?: string;
};

export type Read = {
  id: string;
  cameraId: string;
  cameraName: string;
  ts: number;
  plate: string;
  plateConf: number;
  color: string;
  colorName: string;
  make: string;
  vehicleType: VehicleType;
  direction: "in" | "out" | "unknown";
  snapshot: string | null;
  hot: boolean;
  known: boolean;
};

export type HotlistEntry = {
  id: string;
  plate: string;
  reason: string;
  severity: "bolo" | "stolen" | "missing" | "custom";
  addedAt: number;
  active: boolean;
};

export type KnownPlate = {
  id: string;
  plate: string;
  label: string;
};

export type Alert = {
  id: string;
  readId: string;
  plate: string;
  reason: string;
  severity: HotlistEntry["severity"];
  cameraName: string;
  cameraId: string;
  ts: number;
  acked: boolean;
};

export type Settings = {
  audioAlerts: boolean;
  showBoxes: boolean;
  showPlates: boolean;
  density: number;
};

export type Detection = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  plate?: string;
  kind: "vehicle" | "person" | "plate";
  confidence: number;
  hot?: boolean;
  known?: boolean;
};

export type SimVehicle = {
  id: string;
  plate: string;
  color: string;
  colorName: string;
  make: string;
  type: VehicleType;
  dir: 1 | -1;
  t: number;
  speed: number;
  lane: number;
  captured: boolean;
  hot: boolean;
  known: boolean;
};

export type SimPerson = {
  id: string;
  t: number;
  speed: number;
  side: 0 | 1;
  captured: boolean;
};

export type MapCar = {
  id: string;
  cameraId: string;
  x: number;
  y: number;
  color: string;
  hot: boolean;
  plate: string;
};
