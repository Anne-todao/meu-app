import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function Login({ onEntrar, onCadastrar }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  function entrar() {
    if (!email.trim() || !senha) {
      setErro('Preencha o e-mail e a senha.');
      return;
    }
    setErro(onEntrar(email, senha));
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>C</Text>
        </View>
        <Text style={styles.titulo}>CLINAF Saúde</Text>
        <Text style={styles.subtitulo}>Acesse sua conta</Text>

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="nome@clinica.com"
          placeholderTextColor="#94A3B8"
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          value={senha}
          onChangeText={setSenha}
          placeholder="Sua senha"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          style={styles.input}
        />

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        <Pressable style={styles.botao} onPress={entrar}>
          <Text style={styles.botaoTexto}>Entrar</Text>
        </Pressable>

        <Pressable onPress={onCadastrar} style={styles.linkBotao}>
          <Text style={styles.link}>
            Não tem conta? <Text style={styles.linkAtivo}>Cadastre-se</Text>
          </Text>
        </Pressable>

        <Text style={styles.dica}>Teste: teste@clinaf.com / 123456</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#EAF6F3',
    padding: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#0F766E',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
  },
  titulo: {
    marginTop: 14,
    textAlign: 'center',
    color: '#134E4A',
    fontSize: 25,
    fontWeight: '800',
  },
  subtitulo: {
    marginTop: 4,
    marginBottom: 24,
    textAlign: 'center',
    color: '#64748B',
  },
  label: {
    color: '#334155',
    marginBottom: 7,
    marginTop: 10,
    fontWeight: '700',
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  erro: {
    color: '#DC2626',
    marginTop: 12,
  },
  botao: {
    height: 52,
    borderRadius: 12,
    backgroundColor: '#0F766E',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  linkBotao: {
    marginTop: 18,
  },
  link: {
    textAlign: 'center',
    color: '#64748B',
  },
  linkAtivo: {
    color: '#0F766E',
    fontWeight: '800',
  },
  dica: {
    marginTop: 20,
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
  },
});