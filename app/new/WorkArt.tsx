import type { ReactNode } from "react";

import { coral, ink } from "./AboutProcess";
import { Drawing } from "./GearArt";
import type { ServiceId } from "./stories";

// Hand-drawn line art for the Services rows, one per service, in the About and Gear style:
// round caps, text-colour ink, orange accents and a wobble filter per drawing.

/** 3D & 4D Gaussian splats: a house circled by a 360° orbit arrow. */
function Splats() {
  return (
    <Drawing id="work-property">
      <path {...ink} strokeWidth={2} strokeDasharray="4 7" d="M42 82 Q48 48 100 46 Q152 48 158 82" />
      <path {...ink} d="M68 112 L68 72 L100 46 L132 72 L132 112 Z M92 112 L92 92 L108 92 L108 112" />
      <path {...ink} strokeWidth={2.5} d="M76 80 L86 80 L86 88 L76 88 Z M114 80 L124 80 L124 88 L114 88 Z" />
      <path {...coral} d="M42 84 Q40 124 100 126 Q160 124 158 86" />
      <path {...coral} d="M150 94 L158 84 L165 95" />
    </Drawing>
  );
}

/** AI automation: smart glasses beside a report with ticks. */
function Automation() {
  return (
    <Drawing id="work-inspection">
      <circle {...ink} cx="54" cy="62" r="17" />
      <circle {...ink} cx="96" cy="62" r="17" />
      <path {...ink} d="M71 59 Q75 54 79 59 M37 58 L26 50 M113 58 L124 50" />
      <path {...ink} d="M122 66 L172 66 L172 130 L122 130 Z" />
      <path {...ink} strokeWidth={2} d="M146 84 L164 84 M146 101 L164 101 M146 118 L164 118" />
      <path {...coral} d="M129 84 L133 88 L139 80 M129 101 L133 105 L139 97 M129 118 L133 122 L139 114" />
    </Drawing>
  );
}

/** Custom software: a browser window with code brackets. */
function Software() {
  return (
    <Drawing id="work-software">
      <path {...ink} d="M28 32 L172 32 L172 122 L28 122 Z M28 50 L172 50" />
      {[40, 52, 64].map((cx) => (
        <circle key={cx} {...ink} strokeWidth={2} cx={cx} cy="41" r="3" />
      ))}
      <path {...coral} d="M82 70 L64 86 L82 102 M118 70 L136 86 L118 102" />
      <path {...ink} d="M108 66 L92 106" />
    </Drawing>
  );
}

export const workArt: Record<ServiceId, ReactNode> = {
  splats: <Splats />,
  automation: <Automation />,
  software: <Software />,
};
