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

export default function Cadastrar({ onCadastrar, onVoltar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  function cadastrar() {
    if (!nome.trim() || !email.trim() || !senha) {
      setErro('Preencha todos os campos.');
      return;
    }
    if (senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    setErro(onCadastrar({ nome, email, senha }));
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.titulo}>Criar conta</Text>
        <Text style={styles.subtitulo}>Cadastre seus dados de acesso</Text>

        <Text style={styles.label}>Nome</Text>
        <TextInput value={nome} onChangeText={setNome} placeholder="Seu nome" style={styles.input} />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="nome@clinica.com"
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          value={senha}
          onChangeText={setSenha}
          placeholder="Mínimo 6 caracteres"
          secureTextEntry
          style={styles.input}
        />

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}

        <Pressable style={styles.botao} onPress={cadastrar}>
          <Text style={styles.botaoTexto}>Cadastrar</Text>
        </Pressable>

        <Pressable onPress={onVoltar} style={styles.linkBotao}>
          <Text style={styles.link}>Já tenho uma conta</Text>
        </Pressable>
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
  titulo: {
    color: '#134E4A',
    fontSize: 25,
    fontWeight: '800',
  },
  subtitulo: {
    color: '#64748B',
    marginTop: 4,
    marginBottom: 20,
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
    color: '#0F766E',
    fontWeight: '700',
  },
});