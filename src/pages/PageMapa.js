import { useState, useEffect } from "react";
import { View, Platform } from "react-native";
import MapView, { Marker, UrlTile } from "react-native-maps";
import * as Location from "expo-location";

function PageMapa() {
    const [localizacao, setLocalizacao] = useState(null);

    async function obterLocalizacao() {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                alert("Permissão de localização negada.");
                return;
            }

            const posicao = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });

            setLocalizacao({
                latitude: posicao.coords.latitude,
                longitude: posicao.coords.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            });
        } catch (e) {
            alert("Erro ao obter localização.");
        }
    }

    useEffect(() => {
        obterLocalizacao();
    }, []);

    return (
        <View style={{ flex: 1 }}>
            {localizacao &&
                <MapView
                    style={{ flex: 1 }}
                    initialRegion={localizacao}
                    mapType={Platform.OS === "android" ? "none" : "standard"}
                >
                    <UrlTile
                        urlTemplate="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
                        maximumZ={19}
                        flipY={false}
                        shouldReplaceMapContent={true}
                    />
                    <Marker
                        coordinate={{
                            latitude: localizacao.latitude,
                            longitude: localizacao.longitude,
                        }}
                        title="Você está aqui"
                        description="Localização atual"
                    />
                </MapView>
            }
        </View>
    );
}
export default PageMapa