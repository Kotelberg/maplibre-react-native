import {
  GeoJSONSource,
  Layer,
  type LngLat,
  Map,
} from "@maplibre/maplibre-react-native";
import { useState } from "react";
import { Text } from "react-native";

import { Bubble } from "@/components/Bubble";
import { MAPLIBRE_DEMO_STYLE } from "@/constants/MAPLIBRE_DEMO_STYLE";

export function ShowTapUp() {
  const [preview, setPreview] = useState<LngLat>();
  const [selected, setSelected] = useState<LngLat>();
  const shown = preview ?? selected;

  return (
    <>
      <Map
        mapStyle={MAPLIBRE_DEMO_STYLE}
        onTapUp={(event) => setPreview(event.nativeEvent.lngLat)}
        onTapCancel={() => setPreview(undefined)}
        onPress={(event) => {
          setPreview(undefined);
          setSelected(event.nativeEvent.lngLat);
        }}
      >
        {shown && (
          <GeoJSONSource
            id="tap"
            data={{ type: "Point", coordinates: shown as number[] }}
          >
            <Layer
              id="tap-circle"
              type="circle"
              paint={{
                "circle-radius": 12,
                "circle-color": preview ? "#f5b400" : "#1a73e8",
              }}
            />
          </GeoJSONSource>
        )}
      </Map>
      <Bubble>
        <Text>
          The dot is yellow from the moment the finger goes up and blue once the
          tap is confirmed. A double tap takes it back.
        </Text>
      </Bubble>
    </>
  );
}
