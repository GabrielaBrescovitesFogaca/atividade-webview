import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from "@react-navigation/drawer";
import StackNavigator from "./StackNavigator";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import PageIFPR from "../pages/PageIFPR";
import { TouchableOpacity, View, Text } from "react-native";
import { useState } from "react";
import { Avatar } from "react-native-paper";

const Drawer = createDrawerNavigator();

function DrawerNavigator(drawerProps) {
    const [loadingImage, setLoadingImage] = useState(false)

    async function handleChangeImage() {
        try {
            setLoadingImage(true)
            // ...

        } catch (err) {

        } finally {
            setLoadingImage(false)
        }


    }

    function DrawerContent(props) {
        return (
            <DrawerContentScrollView {...props}>
                <View>
                    <TouchableOpacity onPress={handleChangeImage} disabled={loadingImage}>
                        <Avatar.Text
                            size={48}
                            label={nome.length >= 2 ? nome.substring(0, 2).toUpperCase() : 'US'}
                        />
                    </TouchableOpacity>
                    <View>
                        <Text variant="titleMedium">{nome}</Text>
                        <Text variant="bodySmall">{email}</Text>
                    </View>
                </View>
                <DrawerItemList {...props} />
                <DrawerItem
                    label="Sair"
                    icon={() => <MaterialIcons name="logout" size={24} color="red" />}
                    onPress={() => props.deslogar()}
                />
            </DrawerContentScrollView>
        )
    }

    return (
        <Drawer.Navigator
            drawerContent={(navProps) =>
                <DrawerContent
                    {...navProps}
                    deslogar={() => drawerProps.deslogar()}
                />}
        >
            <Drawer.Screen name="Início" component={StackNavigator}
                options={{
                    drawerIcon: () => <Ionicons name="home" size={24} color="blue" />
                }} />
            <Drawer.Screen name="IFPR" component={PageIFPR} />
        </Drawer.Navigator>
    )
}

export default DrawerNavigator;