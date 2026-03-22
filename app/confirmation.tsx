import { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Animated, {
  FadeInDown,
  FadeInUp,
  ZoomIn,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Ionicons from "@expo/vector-icons/Ionicons";

function PulsingRing() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.6, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1
    );
    opacity.value = withRepeat(
      withTiming(0, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return <Animated.View style={[styles.pulseRing, animatedStyle]} />;
}

function DetailRow({ icon, label, value, delay }: any) {
  return (
    <Animated.View
      entering={FadeInDown.duration(400).delay(delay)}
      style={styles.row}
    >
      <Ionicons name={icon} size={18} />
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </Animated.View>
  );
}

export default function Confirmation() {
  const [player, setPlayer] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      const data = await AsyncStorage.getItem("player");
      if (data) setPlayer(JSON.parse(data));
    };
    load();
  }, []);

  if (!player) return null;

  return (
    <View style={styles.container}>
      {/* HERO */}
      <LinearGradient
        colors={["#064E3B", "#065F46", "#047857"]}
        style={styles.hero}
      >
        
       

        <View style={styles.badgeContainer}>
          <PulsingRing />
          <Animated.View
            entering={ZoomIn.duration(500).delay(200).springify()}
            style={styles.circle}
          >
            <Ionicons name="checkmark" size={28} color="white" />
          </Animated.View>
        </View>

        <Animated.Text entering={FadeInUp.duration(500)} style={styles.title}>
          You're Registered!
        </Animated.Text>

        <Animated.Text
          entering={FadeInUp.duration(600)}
          style={styles.subtitle}
        >
          See you on the pitch
        </Animated.Text>
      </LinearGradient>

      {/* CARD */}
      <Animated.View entering={FadeInDown.duration(600)} style={styles.card}>
        <Text style={styles.cardTitle}>Registration Details</Text>

        <DetailRow
          icon="person-outline"
          label="Name"
          value={player.name}
          delay={200}
        />

        <DetailRow
          icon="mail-outline"
          label="Email"
          value={player.email}
          delay={300}
        />

        <DetailRow
          icon="football-outline"
          label="Position"
          value={player.position}
          delay={400}
        />
      </Animated.View>

      {/* BUTTONS */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.editBtn}
      >
        <Text style={styles.editText}>Edit Registration</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.replace("/")}
        style={styles.doneBtn}
      >
        <Text style={styles.doneText}>Done</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f5f7f6",
      alignItems: "center",
    },
  
    hero: {
      width: "100%",
      alignItems: "center",
      paddingTop: 90,
      paddingBottom: 50,
    },
    badgeContainer: {
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
        width: 88,
        height: 88,
      },
     
      badge: {
        width: 72,
        height: 72,
        borderRadius: 36,
        shadowColor: "#10B981",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
      },
    pulseRing: {
      position: "absolute",
      width: 90,
      height: 90,
      borderRadius: 45,
      borderWidth: 2,
      borderColor: "#6ee7b7",
    },
  
    circle: {
      width: 70,
      height: 70,
      borderRadius: 35,
      backgroundColor: "#00A86B",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
    },
  
    title: {
      color: "white",
      fontSize: 20,
      fontWeight: "700",
    },
  
    subtitle: {
      color: "#d1fae5",
      marginTop: 6,
    },
  
    card: {
      backgroundColor: "white",
      width: "90%",
      marginTop: -30,
      padding: 20,
      borderRadius: 16,
      elevation: 4,
      gap: 16,
    },
  
    cardTitle: {
      fontWeight: "600",
      marginBottom: 10,
    },
  
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
  
    label: {
      fontSize: 12,
      color: "#888",
    },
  
    value: {
      fontWeight: "500",
    },
  
    editBtn: {
      marginTop: 30,
      borderWidth: 1,
      borderColor: "#00A86B",
      padding: 14,
      borderRadius: 12,
      width: "90%",
    },
  
    editText: {
      textAlign: "center",
      color: "#00A86B",
      fontWeight: "500",
    },
  
    doneBtn: {
      marginTop: 12,
      backgroundColor: "#00A86B",
      padding: 16,
      borderRadius: 12,
      width: "90%",
    },
  
    doneText: {
      textAlign: "center",
      color: "white",
      fontWeight: "600",
    },
  });