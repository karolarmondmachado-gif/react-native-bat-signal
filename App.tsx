
import { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  View,
} from 'react-native';

export default function App() {
  const [tela, setTela] = useState('inicio');
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [erro, setErro] = useState('');

  function enviarSinal() {
    if (!nome.trim() || !telefone.trim() || !localizacao.trim()) {
      setErro('Preencha os campos obrigatórios.');
      return;
    }

    setErro('');
    setTela('sucesso');
  }

  function reiniciar() {
    setNome('');
    setTelefone('');
    setLocalizacao('');
    setObservacoes('');
    setErro('');
    setTela('inicio');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
  source={require('./assets/bat-logo.png')}
  style={styles.logo}
/>
      <Text style={styles.titulo}>BAT SIGNAL</Text>

      {tela === 'inicio' && (
        <View style={styles.conteudo}>
          <Text style={styles.subtitulo}>
            Gotham precisa de você.
          </Text>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => setTela('formulario')}
          >
            <Text style={styles.textoBotao}>
              ATIVAR BAT-SINAL
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {tela === 'formulario' && (
        <View style={styles.conteudo}>
          <TextInput
            style={styles.input}
            placeholder="Nome completo"
            placeholderTextColor="#999"
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            style={styles.input}
            placeholder="Telefone"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            value={telefone}
            onChangeText={setTelefone}
          />

          <TextInput
            style={styles.input}
            placeholder="Localização"
            placeholderTextColor="#999"
            value={localizacao}
            onChangeText={setLocalizacao}
          />

          <TextInput
            style={[styles.input, styles.observacoes]}
            placeholder="Observações (opcional)"
            placeholderTextColor="#999"
            multiline
            value={observacoes}
            onChangeText={setObservacoes}
          />

          {!!erro && (
            <Text style={styles.erro}>{erro}</Text>
          )}

          <TouchableOpacity
            style={styles.botao}
            onPress={enviarSinal}
          >
            <Text style={styles.textoBotao}>
              ENVIAR SINAL
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {tela === 'sucesso' && (
        <View style={styles.conteudo}>
          <Text style={styles.sucesso}>
            Seu Bat-Sinal foi ativado!
          </Text>

          <Text style={styles.subtitulo}>
            Simulação concluída com sucesso.
          </Text>

          <TouchableOpacity
            style={styles.botao}
            onPress={reiniciar}
          >
            <Text style={styles.textoBotao}>
              VOLTAR AO INÍCIO
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  logo: {
    width: 180,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 15,
},
  titulo: {
    color: '#FFD700',
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 4,
    marginBottom: 25,
  },
  conteudo: {
    width: '100%',
    maxWidth: 400,
  },
  subtitulo: {
    color: '#CCCCCC',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
  },
  botao: {
    backgroundColor: '#FFD700',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#121212',
    fontWeight: 'bold',
    fontSize: 16,
  },
  input: {
    backgroundColor: '#252525',
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#555555',
    borderRadius: 8,
    padding: 15,
    marginBottom: 12,
    fontSize: 16,
  },
  observacoes: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  sucesso: {
    color: '#FFD700',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  erro: {
    color: '#FF6666',
    marginBottom: 10,
  },
});
