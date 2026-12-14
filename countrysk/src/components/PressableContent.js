import { View, Text } from "react-native";
import { MAIN_COLOR } from "../../assets/styleConst";

export default function PressableContent({ title, category }) {

    return (
        <View style={styles.container}>
            <Text style={category === "main" ? styles.main : styles.secondary}>
                {title}
            </Text>
        </View>
    );
}

const styles = ({
    container: {
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },
    main: {
        fontSize: 18,
        fontWeight: "700",
        color: "#ffffff",
        backgroundColor: MAIN_COLOR,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        overflow: "hidden",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.18,
        shadowRadius: 3,
        textAlign: "center",
    },
    secondary: {
        fontSize: 16,
        fontWeight: "600",
        color: MAIN_COLOR,
        backgroundColor: "#f8f2e2",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#d6bdb7",
        textAlign: "center",
    },
});