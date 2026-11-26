import { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Consultas from './Consultas';
import Estoque from './Estoque';
import Receitas from './Receitas';
import Perfil from './Perfil';

const ABA = [
  { id: 'inicio', label: 'Início', icone: '⌂' },
  { id: 'consultas', label: 'Consultas', icone: '□' },
  { id: 'estoque', label: 'Estoque', icone: '+' },
  { id: 'receitas', label: 'Receitas', icone: '≡' },
  { id: 'perfil', label: 'Perfil', icone: '○' },
];

export default function PaginaInicial({ usuario, onSair }) {
  const [aba, setAba] = useState('inicio');

  function inicio() {
    return (
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.boasVindas}>
          <Text style={styles.miniTitulo}>Painel clínico</Text>
          <Text style={styles.titulo}>Olá, {usuario?.nome || 'Profissional'}</Text>
        </View>

        <View style={styles.cards}>
          <View style={[styles.card, styles.cardAzul]}>
            <Text style={styles.cardValor}>8</Text>
            <Text style={styles.cardTitulo}>Consultas hoje</Text>
          </View>
          <View style={[styles.card, styles.cardVerde]}>
            <Text style={styles.cardValor}>3</Text>
            <Text style={styles.cardTitulo}>Novos pacientes</Text>
          </View>
          <View style={[styles.card, styles.cardLaranja]}>
            <Text style={styles.cardValor}>12</Text>
            <Text style={styles.cardTitulo}>Itens em alerta</Text>
          </View>
        </View>

        <Text style={styles.secaoTitulo}>Próximas consultas</Text>
        {[
          ['09:00', 'Maria Silva', 'Retorno'],
          ['10:30', 'João Santos', 'Avaliação'],
          ['14:00', 'Carla Souza', 'Consulta'],
        ].map(([hora, paciente, tipo]) => (
          <View style={styles.itemLista} key={`${hora}-${paciente}`}>
            <View style={styles.horaBox}>
              <Text style={styles.hora}>{hora}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.paciente}>{paciente}</Text>
              <Text style={styles.tipo}>{tipo}</Text>
            </View>
            <Text style={styles.seta}>›</Text>
          </View>
        ))}
      </ScrollView>
    );
  }

  let conteudo = inicio();
  if (aba === 'consultas') conteudo = <Consultas />;
  if (aba === 'estoque') conteudo = <Estoque />;
  if (aba === 'receitas') conteudo = <Receitas />;
  if (aba === 'perfil') conteudo = <Perfil usuario={usuario} onSair={onSair} />;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.corpo}>{conteudo}</View>
      <View style={styles.navegacao}>
        {ABA.map((item) => {
          const ativo = aba === item.id;
          return (
            <Pressable
              key={item.id}
              style={[styles.aba, ativo && styles.abaAtiva]}
              onPress={() => setAba(item.id)}
            >
              <Text style={[styles.icone, ativo && styles.iconeAtivo]}>{item.icone}</Text>
              <Text style={[styles.abaTexto, ativo && styles.abaTextoAtiva]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F6',
  },
  corpo: {
    flex: 1,
  },
  conteudo: {
    padding: 20,
  },
  boasVindas: {
    backgroundColor: '#0F766E',
    borderRadius: 18,
    padding: 20,
  },
  miniTitulo: {
    color: '#CCFBF1',
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 5,
  },
  cards: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  card: {
    flex: 1,
    minHeight: 110,
    borderRadius: 14,
    padding: 12,
  },
  cardAzul: { backgroundColor: '#DBEAFE' },
  cardVerde: { backgroundColor: '#DCFCE7' },
  cardLaranja: { backgroundColor: '#FFEDD5' },
  cardValor: {
    color: '#1E293B',
    fontSize: 26,
    fontWeight: '800',
  },
  cardTitulo: {
    color: '#475569',
    marginTop: 8,
    fontSize: 12,
  },
  secaoTitulo: {
    color: '#1E293B',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 24,
    marginBottom: 10,
  },
  itemLista: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  horaBox: {
    width: 58,
    height: 58,
    borderRadius: 12,
    backgroundColor: '#E6F4F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  hora: {
    color: '#0F766E',
    fontWeight: '800',
  },
  paciente: {
    color: '#1E293B',
    fontWeight: '800',
  },
  tipo: {
    color: '#64748B',
    marginTop: 4,
  },
  seta: {
    color: '#94A3B8',
    fontSize: 28,
  },
  navegacao: {
    height: 72,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    flexDirection: 'row',
  },
  aba: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  abaAtiva: {
    borderTopWidth: 3,
    borderTopColor: '#0F766E',
  },
  icone: {
    color: '#94A3B8',
    fontSize: 20,
  },
  iconeAtivo: {
    color: '#0F766E',
  },
  abaTexto: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 3,
  },
  abaTextoAtiva: {
    color: '#0F766E',
    fontWeight: '800',
  },
});