import "@/global.css"
import { Text, View } from "react-native";
import {Link} from "expo-router";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-white">
            <Text className="text-xl font-bold text-blue-500">
                Welcome to Subscription App!
            </Text>
            <Link href="/onBoard" className="m-4 p-4 text-3xl bg-amber-600 rounded ">onBoard</Link>
            <Link href="/(auth)/sign-in" className="m-4 p-4 text-3xl bg-amber-600 rounded ">Go to Sign in</Link>
            <Link href="/(auth)/sign-up" className="m-4 p-4 text-3xl bg-amber-600 rounded ">Go to Sign up</Link>

            <Link href="/subscriptions/spotify" className=" ">Spotify Subscription</Link>
            <Link href={{
                pathname:"/subscription/[id]",
                params:{id:"claude"}
            }} className=" ">Claude Max Subscription</Link>
        </View>
    );
}