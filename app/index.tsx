import { InputField } from "@/components/inputfield";
import { PositionCard } from "@/components/positionCard";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeInUp,
  SlideInRight,
} from "react-native-reanimated";

const positions = [
  { label: "Goalkeeper", icon: "hand-left-outline", short: "GK" },
  { label: "Defender", icon: "shield-outline", short: "DEF" },
  { label: "Midfielder", icon: "flash-outline", short: "MID" },
  { label: "Forward", icon: "football-outline", short: "FWD" },
];

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    position: false,
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    position: "",
  });

  useEffect(() => {
    const load = async () => {
      const data = await AsyncStorage.getItem("player");
      if (data) {
        const parsed = JSON.parse(data);
        setName(parsed.name);
        setEmail(parsed.email);
        setPosition(parsed.position);
      }
    };
    load();
  }, []);

  // ✅ Validation function
  const validate = () => {
    const newErrors = {
      name: "",
      email: "",
      position: "",
    };

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!position) {
      newErrors.position = "Select a position";
    }

    setErrors(newErrors);

    return !newErrors.name && !newErrors.email && !newErrors.position;
  };

  const isValid =
    name.trim() && /\S+@\S+\.\S+/.test(email) && position;

  const handleSubmit = async () => {
    const valid = validate();
    if (!valid) return;

    await AsyncStorage.setItem(
      "player",
      JSON.stringify({ name, email, position })
    );

    router.push("/confirmation");
  };

  return (
    <View style={styles.root}>
      {/* HERO */}
      <LinearGradient
        colors={["#064E3B", "#065F46", "#047857"]}
        style={styles.hero}
      >
        <View style={styles.decoCircle1} />
        <View style={styles.decoCircle2} />

        <Animated.Text entering={FadeInUp.duration(500)} style={styles.logo}>
          TurfHub
        </Animated.Text>

        <Animated.Text entering={FadeInUp.duration(600)} style={styles.title}>
          Player Registration
        </Animated.Text>

        <Animated.Text
          entering={FadeInUp.duration(700)}
          style={styles.subtitle}
        >
          Join the next football session
        </Animated.Text>
      </LinearGradient>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* CARD */}
          <Animated.View
            entering={FadeInDown.duration(500)}
            style={styles.card}
          >
            <Text style={styles.cardTitle}>Your Details</Text>

            {/* NAME */}
            <Animated.View entering={SlideInRight.duration(400)}>
              <InputField
                icon="person-outline"
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
                onBlur={() =>
                  setTouched((prev) => ({ ...prev, name: true }))
                }
                error={touched.name ? errors.name : ""}
              />
            </Animated.View>

            {/* EMAIL */}
            <Animated.View entering={SlideInRight.duration(500)}>
              <InputField
                icon="mail-outline"
                placeholder="Email Address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                onBlur={() =>
                  setTouched((prev) => ({ ...prev, email: true }))
                }
                error={touched.email ? errors.email : ""}
              />
            </Animated.View>

            {/* POSITION */}
            <Text style={styles.label}>Preferred Position</Text>

            <View style={styles.grid}>
              {positions.map((item) => (
                <PositionCard
                  key={item.label}
                  item={item}
                  active={position === item.label}
                  onPress={() => {
                    setPosition(item.label);
                    setTouched((prev) => ({
                      ...prev,
                      position: true,
                    }));
                  }}
                />
              ))}
            </View>

            {/* POSITION ERROR */}
            {touched.position && errors.position ? (
              <Text style={styles.errorText}>
                {errors.position}
              </Text>
            ) : null}

            {/* BUTTON */}
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={!isValid}
              style={[
                styles.button,
                !isValid && { backgroundColor: "#ccc" },
              ]}
            >
              <Text style={styles.buttonText}>Register Now</Text>
            </TouchableOpacity>

            <Text style={styles.footer}>
              By registering, you confirm your attendance.
            </Text>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#f5f7f6",
  },

  hero: {
    paddingTop: 80,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },

  decoCircle1: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.06)",
  },

  decoCircle2: {
    position: "absolute",
    bottom: -20,
    left: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.04)",
  },

  logo: {
    color: "#00A86B",
    fontSize: 28,
    fontWeight: "bold",
  },

  title: {
    color: "white",
    fontSize: 20,
    marginTop: 6,
    fontWeight: "600",
  },

  subtitle: {
    color: "#d1fae5",
    marginTop: 4,
  },

  scroll: {
    paddingBottom: 40,
    marginTop: -20,
  },

  card: {
    backgroundColor: "white",
    margin: 16,
    padding: 18,
    paddingTop: 40,
    borderRadius: 16,
    elevation: 4,
  },

  cardTitle: {
    fontWeight: "800",
    marginBottom: 16,
    fontSize: 24,
  },

  label: {
    marginTop: 10,
    marginBottom: 8,
    fontWeight: "500",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  button: {
    marginTop: 20,
    backgroundColor: "#00A86B",
    padding: 16,
    borderRadius: 12,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  },

  footer: {
    marginTop: 16,
    textAlign: "center",
    fontSize: 12,
    color: "#888",
  },

  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 6,
  },
});