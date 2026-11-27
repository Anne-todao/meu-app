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


      <View style={cadCima}>

        <View style={styles.NomeEmail}>
        <Text style={styles.label}>Nome</Text>
        <TextInput 
        value={nome} 
        onChangeText={setNome} 
        placeholder="Seu nome" 
        style={styles.input}
         />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="nome@clinica.com"
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />
        </View>

      <View style={styles.CpfWhatsapp}>
        <Text style={styles.label}>CPF</Text>
        <TextInput
          value={cpf}
          onChangeText={setCpf}
          placeholder="000.000.000-00"
          autoCapitalize="none"
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>WhatsApp</Text>
        <TextInput
          value={whatsapp}
          onChangeText={setWhatsapp}
          placeholder="(00) 00000-0000"
          autoCapitalize="none"
          keyboardType="phone-pad"
          style={styles.input}
        />
        </View>
        </View>

      <Card style={styles.Endereco}>
        <Text style={styles.Titulo}>Endereço pelo CEP</Text>

        <View style={styles.Cep}>
        <Text style={styles.label}>CEP</Text>
        <TextInput
          value={cep}
          onChangeText={setCep}
          placeholder="00000-000"
          autoCapitalize="none"
          keyboardType="numeric"
          style={styles.input}
        />

        <Pressable style={styles.botaoCep} onPress={buscarCep}>
          <Text style={styles.botaoCepTexto}>Buscar</Text>
        </Pressable>

        <Text style={styles.Buscar}>Digite os 8 dígitos do CEP para preencher</Text>
        </View>

        <View style={styles.EnderecoInputs}>

          <View style={styles.RuaNumero}>
        <Text style={styles.label}>Rua/Logradouro</Text>
        <TextInput
          value={rua}
          onChangeText={setRua}
          placeholder="Rua/Avenida"
          autoCapitalize="words"
          style={styles.input}
        />

        <Text style={styles.label}>Número</Text>
        <TextInput
          value={numero}
          onChangeText={setNumero}
          placeholder="120"
          autoCapitalize="none"
          keyboardType="numeric"
          style={styles.input}
        />
        </View>

      <View style={styles.ComplBaiCidUf}>

        <Text style={styles.label}>Complemento</Text>
        <TextInput
          value={complemento}
          onChangeText={setComplemento}
          placeholder="Apto/Casa"
          autoCapitalize="none"
          style={styles.input}
        />

        <Text style={styles.label}>Bairro</Text>
        <TextInput
          value={bairro} 
          onChangeText={setBairro}
          placeholder="Bairro"
          autoCapitalize="words"
          style={styles.input}
        />

        <Text style={styles.label}>Cidade</Text>
        <TextInput
          value={cidade}
          onChangeText={setCidade}
          placeholder="Cidade"
          autoCapitalize="words"
          style={styles.input}
        />

        <Text style={styles.label}>UF</Text>
        <TextInput
          value={uf}
          onChangeText={setUf}
          placeholder="SP"
          autoCapitalize="characters"
          style={styles.input}
        />

        </View>

      <View style={styles.Senha}>
        <Text style={styles.label}>Crie sua senha</Text>
        <TextInput
          value={senha}
          onChangeText={setSenha}
          placeholder="Mínimo 4 caracteres"
          secureTextEntry
          style={styles.input}
        />
        </View>
        </View>
      </Card>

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
    backgroundColor: '#ffffff',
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