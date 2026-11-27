import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';

export default function Login({ onEntrar, onCadastrar }) {
  const [abaAtiva, setAbaAtiva] = useState('entrar');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');


  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  return (
    <View style={styles.page}>
    
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>✚</Text>
          </View>
          <View>
            <Text style={styles.headerTitle}>CLINAF — Saúde & Cuidado</Text>
            <Text style={styles.headerSubtitle}>
              Portal Integrado de Medicamentos, Receitas e Consultas
            </Text>
          </View>
        </View>

        {isDesktop && (
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.fontBtn}>
              <Text style={styles.fontBtnText}>A-</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.fontBtn}>
              <Text style={styles.fontBtnText}>A</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.fontBtn}>
              <Text style={styles.fontBtnText}>A+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contrastBtn}>
              <Text style={styles.contrastBtnText}>Alto Contraste</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

   
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.mainContainer, isDesktop && styles.mainContainerDesktop]}>
          
      
          <View style={[styles.cardAzul, isDesktop && styles.cardAzulDesktop]}>
            <View style={styles.cardLogoBox}>
              <Text style={styles.cardLogoIcon}>✚</Text>
            </View>

            <Text style={styles.cardAzulTitle}>
              Sua rotina de saúde organizada em um só lugar.
            </Text>

            <Text style={styles.cardAzulDesc}>
              Controle seus horários e estoque de medicamentos, guarde suas receitas, acompanhe sua Carteirinha do SUS e agende consultas pelo CEP.
            </Text>

            <View style={styles.listaContainer}>
              <Text style={styles.itemLista}>
                ✓  Controle inteligente de comprimidos restantes
              </Text>
              <Text style={styles.itemLista}>
                ✓  Carteira do SUS, alergias, vacinas e documentos
              </Text>
              <Text style={styles.itemLista}>
                ✓  Busca de clínicas próximas pelo CEP
              </Text>
            </View>
          </View>

      
          <View style={[styles.cardBranco, isDesktop && styles.cardBrancoDesktop]}>
         
            <View style={styles.tabsContainer}>
              <TouchableOpacity
                style={[styles.tab, abaAtiva === 'entrar' && styles.tabActive]}
                onPress={() => setAbaAtiva('entrar')}
              >
                <Text style={[styles.tabText, abaAtiva === 'entrar' && styles.tabTextActive]}>
                  Entrar na Conta
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.tab, abaAtiva === 'cadastrar' && styles.tabActive]}
                onPress={() => setAbaAtiva('cadastrar')}
              >
                <Text style={[styles.tabText, abaAtiva === 'cadastrar' && styles.tabTextActive]}>
                  Criar Nova Conta
                </Text>
              </TouchableOpacity>
            </View>

         
            <View style={styles.formBox}>
              <Text style={styles.formTitle}>
                {abaAtiva === 'entrar' ? 'Acesso do Paciente' : 'Cadastro de Paciente'}
              </Text>
              <Text style={styles.formSubtitle}>
                {abaAtiva === 'entrar'
                  ? 'Entre com seu e-mail ou CPF para gerenciar seus medicamentos e receitas.'
                  : 'Preencha seus dados para começar a organizar sua saúde.'}
              </Text>

              {abaAtiva === 'cadastrar' && (
                <>
                  <Text style={styles.label}>Nome Completo</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Ex.: João da Silva"
                    placeholderTextColor="#94A3B8"
                    value={nome}
                    onChangeText={setNome}
                  />
                </>
              )}

              <Text style={styles.label}>E-mail ou CPF</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex.: joao@email.com ou 000.000.000-00"
                placeholderTextColor="#94A3B8"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
              />

              <Text style={styles.label}>Senha</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                placeholderTextColor="#94A3B8"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
              />

        

              <TouchableOpacity
                style={styles.submitBtn}
                onPress={() =>
                  abaAtiva === 'entrar'
                    ? onEntrar && onEntrar(email, senha)
                    : onCadastrar && onCadastrar(nome, email, senha)
                }
              >
                <Text style={styles.submitBtnText}>
                  {abaAtiva === 'entrar' ? 'Entrar no Portal' : 'Finalizar Cadastro'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
 
  header: {
    backgroundColor: '#1B3B6F',
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoIcon: {
    color: '#1B3B6F',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#CBD5E1',
    fontSize: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  fontBtn: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 16,
  },
  fontBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  contrastBtn: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  contrastBtnText: {
    color: '#1B3B6F',
    fontSize: 12,
    fontWeight: 'bold',
  },


  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  mainContainer: {
    width: '100%',
    maxWidth: 1050,
    alignSelf: 'center',
    flexDirection: 'column',
    gap: 24,
  },
  mainContainerDesktop: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },

  
  cardAzul: {
    backgroundColor: '#1E467A',
    borderRadius: 16,
    padding: 32,
    justifyContent: 'center',
  },
  cardAzulDesktop: {
    flex: 1,
  },
  cardLogoBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  cardLogoIcon: {
    color: '#1E467A',
    fontSize: 26,
    fontWeight: 'bold',
  },
  cardAzulTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 34,
    marginBottom: 16,
  },
  cardAzulDesc: {
    color: '#E2E8F0',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24,
  },
  listaContainer: {
    gap: 12,
  },
  itemLista: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },


  cardBranco: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardBrancoDesktop: {
    flex: 1.2,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    padding: 4,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#1E467A',
  },
  formBox: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 24,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 6,
  },
  formSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  submitBtn: {
    backgroundColor: '#1E467A',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});