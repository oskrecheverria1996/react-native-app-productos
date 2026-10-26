import { useState } from "react";
import { Alert, KeyboardAvoidingView, ScrollView, useWindowDimensions, View } from "react-native";

import { router } from "expo-router";

import { useAuthStore } from "@/presentation/auth/store/useAuthStore";
import { ThemedText } from "@/presentation/theme/components/themed-text";
import ThemedButton from "@/presentation/theme/components/ThemedButton";
import ThemedLink from "@/presentation/theme/components/ThemedLink";
import ThemedTextInput from "@/presentation/theme/components/ThemedTextInput";

const RegisterScreen = () => {

  const { height } = useWindowDimensions();
  const { register } = useAuthStore();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const [isPosting, setIsPosting] = useState(false);

  const onRegister = async () => {

    const { fullName, email, password } = form;

    if (fullName.length === 0 || email.length === 0 || password.length === 0) {
      return;
    }

    setIsPosting(true);
    const wasSuccessful = await register(fullName, email, password);
    setIsPosting(false);

    if (wasSuccessful) {
      // router.replace('/(products-app)/(home)');
      router.replace('/');
      return;
    }

    Alert.alert('Error', 'Datos erroneos');
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <ScrollView style={{
        paddingHorizontal: 40,
      }}>
        <View style={{ paddingTop: height * 0.35 }}>
          <ThemedText type="title">Crear cuenta</ThemedText>
          <ThemedText style={{ color: 'grey' }}>
            Por favor crea una cuenta para continuar
          </ThemedText>
        </View>

        {/* FullName, Email y password */}
        <View style={{ marginTop: 20 }}>

          <ThemedTextInput
            placeholder="Nombre completo"
            autoCapitalize="words"
            icon="person-outline"
            
            value={form.fullName}
            onChangeText={(value) => setForm({...form, fullName: value})}
          />

          <ThemedTextInput
            placeholder="Correo electrónico"
            keyboardType="email-address"
            autoCapitalize="none"
            icon="mail-outline"
             
            value={form.email}
            onChangeText={(value) => setForm({...form, email: value})}
          />

          <ThemedTextInput
            placeholder="Contraseña"
            secureTextEntry
            autoCapitalize="none"
            icon="lock-closed-outline"
             
            value={form.password}
            onChangeText={(value) => setForm({...form, password: value})}
          />

        </View>

        {/* Spacer */}
        <View style={{ marginTop: 10 }} />

        {/* Boton */}
        <ThemedButton onPress={onRegister} disabled={isPosting} icon="arrow-forward-outline">
          Crear cuenta
        </ThemedButton>

        {/* Spacer */}
        <View style={{ marginTop: 50 }} />

        {/* Enlace a registro */}
        <View style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
          <ThemedText>¿Ya tienes cuenta?</ThemedText>
          <ThemedLink href="/auth/login" style={{ marginHorizontal: 5 }}>
            Ingresar
          </ThemedLink>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default RegisterScreen;