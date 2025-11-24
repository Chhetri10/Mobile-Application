import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Platform,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function App() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [name, setName] = useState("");
  const [service, setService] = useState("Doctor Consultation");
  const [date, setDate] = useState("");
  const [output, setOutput] = useState("");

  const handleBooking = () => {
    if (!name || !date) {
      setOutput("Please fill all fields.");
    } else {
      setOutput(
        `Appointment booked for ${name} on ${date} for ${service}.`
      );
    }
  };

  return (
    <View style={styles.container}>

      {/* HAMBURGER ICON */}
      <TouchableOpacity
        style={styles.hamburger}
        onPress={() => setMenuVisible(!menuVisible)}
      >
        <Text style={styles.hamburgerText}>☰</Text>
      </TouchableOpacity>

      {/* NAVIGATION MENU */}
      {menuVisible && (
        <View style={styles.navMenu}>
          <Text style={styles.navItem}>Home</Text>
          <Text style={styles.navItem}>Book</Text>
          <Text style={styles.navItem}>Appointments</Text>
          <Text style={styles.navItem}>Contact</Text>
        </View>
      )}

      {/* FORM */}
      <View style={styles.form}>
        <Text style={styles.header}>Book an Appointment</Text>

        <Text>Name:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />

        <Text>Select Service:</Text>
        <Picker
          selectedValue={service}
          style={styles.input}
          onValueChange={(value) => setService(value)}
        >
          <Picker.Item label="Doctor Consultation" value="Doctor Consultation" />
          <Picker.Item label="Salon Appointment" value="Salon Appointment" />
          <Picker.Item label="Car Repair" value="Car Repair" />
        </Picker>

        <Text>Date:</Text>
        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD"
          value={date}
          onChangeText={setDate}
        />

        <TouchableOpacity style={styles.button} onPress={handleBooking}>
          <Text style={styles.buttonText}>Book Appointment</Text>
        </TouchableOpacity>

        <Text style={styles.output}>{output}</Text>
      </View>
    </View>
  );
}

/* ---------------------- STYLES ----------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  /* Hamburger */
  hamburger: {
    backgroundColor: "#333",
    padding: 12,
  },
  hamburgerText: {
    color: "white",
    fontSize: 28,
  },

  /* Menu */
  navMenu: {
    backgroundColor: "#333",
    paddingVertical: 10,
  },
  navItem: {
    color: "white",
    fontSize: 18,
    padding: 12,
  },

  /* Form Section */
  form: {
    padding: 20,
  },
  header: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 12,
    marginTop: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: "#333",
    padding: 14,
    marginTop: 15,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
  },
  output: {
    marginTop: 20,
    fontWeight: "bold",
    fontSize: 16,
  },
});
