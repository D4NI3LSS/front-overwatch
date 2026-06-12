import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  atualizarHeroi,
  criarHeroi,
  deletarHeroi,
  listarHerois,
} from '../services/api';
import { styles } from '../styles/heroiStyles';

const FUNCOES = ['Tanque', 'Dano', 'Suporte'];

const heroiInicial = {
  nome: '',
  funcao: 'Dano',
  dificuldade: 1,
  descricao: '',
  foto: '',
};

function diffLabel(n) {
  return '★'.repeat(n) + '☆'.repeat(3 - n);
}

function badgeStyle(funcao) {
  if (funcao === 'Tanque')  return styles.badgeTanque;
  if (funcao === 'Dano')    return styles.badgeDano;
  return styles.badgeSuporte;
}

export default function HeroiScreen() {
  const [herois, setHerois]           = useState([]);
  const [form, setForm]               = useState(heroiInicial);
  const [heroiEditando, setHeroiEditando] = useState(null);

  useEffect(() => {
    carregarHerois();
  }, []);

  async function carregarHerois() {
    try {
      const dados = await listarHerois();
      setHerois(dados);
    } catch (error) {
      Alert.alert('Erro', error.message);
    }
  }

  function alterarCampo(campo, valor) {
    setForm({ ...form, [campo]: valor });
  }

  function limparFormulario() {
    setForm(heroiInicial);
    setHeroiEditando(null);
  }

  async function salvarHeroi() {
    if (!form.nome || !form.descricao) {
      Alert.alert('Atenção', 'Preencha nome e descrição.');
      return;
    }

    const heroi = {
      ...form,
      dificuldade: Number(form.dificuldade),
    };

    try {
      if (heroiEditando) {
        await atualizarHeroi(heroiEditando._id, heroi);
      } else {
        await criarHeroi(heroi);
      }

      limparFormulario();
      carregarHerois();
    } catch (error) {
      Alert.alert('Erro', error.message);
    }
  }

  function editarHeroi(heroi) {
    setHeroiEditando(heroi);
    setForm({
      nome:        heroi.nome,
      funcao:      heroi.funcao,
      dificuldade: heroi.dificuldade,
      descricao:   heroi.descricao,
      foto:        heroi.foto || '',
    });
  }

  function confirmarExclusao(id) {
    Alert.alert('Remover herói', 'Deseja remover este herói do elenco?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            await deletarHeroi(id);
            carregarHerois();
          } catch (error) {
            Alert.alert('Erro', error.message);
          }
        },
      },
    ]);
  }

  function renderItem({ item }) {
    return (
      <View style={styles.card}>
        {!!item.foto && (
          <Image source={{ uri: item.foto }} style={styles.heroImage} />
        )}

        <View style={styles.cardTop}>
          <Text style={styles.heroName}>{item.nome}</Text>
          <View style={[styles.badge, badgeStyle(item.funcao)]}>
            <Text style={styles.badgeText}>{item.funcao}</Text>
          </View>
        </View>

        <Text style={styles.heroDesc}>{item.descricao}</Text>
        <Text style={styles.heroDiff}>Dificuldade: {diffLabel(item.dificuldade)}</Text>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.editButton} onPress={() => editarHeroi(item)}>
            <Text style={styles.actionText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton} onPress={() => confirmarExclusao(item._id)}>
            <Text style={styles.actionText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>⚔ Overwatch</Text>
        <Text style={styles.subtitle}>Gerenciador de Heróis</Text>
      </View>

      {/* Formulário */}
      <View style={styles.form}>

        <Text style={styles.label}>Nome do Herói</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Tracer"
          placeholderTextColor="#4a6080"
          value={form.nome}
          onChangeText={(v) => alterarCampo('nome', v)}
        />

        <Text style={styles.label}>Função</Text>
        <View style={styles.selectorRow}>
          {FUNCOES.map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.selectorBtn, form.funcao === f && styles.selectorBtnActive]}
              onPress={() => alterarCampo('funcao', f)}
            >
              <Text style={[styles.selectorText, form.funcao === f && styles.selectorTextActive]}>
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Dificuldade</Text>
        <View style={styles.starsRow}>
          {[1, 2, 3].map((n) => (
            <TouchableOpacity
              key={n}
              style={[styles.starBtn, form.dificuldade === n && styles.starBtnActive]}
              onPress={() => alterarCampo('dificuldade', n)}
            >
              <Text style={[styles.starText, form.dificuldade === n && styles.starTextActive]}>
                {diffLabel(n)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Habilidades e estilo de jogo..."
          placeholderTextColor="#4a6080"
          value={form.descricao}
          multiline
          onChangeText={(v) => alterarCampo('descricao', v)}
        />

        <Text style={styles.label}>URL da Foto</Text>
        <TextInput
          style={styles.input}
          placeholder="https://..."
          placeholderTextColor="#4a6080"
          value={form.foto}
          onChangeText={(v) => alterarCampo('foto', v)}
        />

        <TouchableOpacity style={styles.button} onPress={salvarHeroi}>
          <Text style={styles.buttonText}>
            {heroiEditando ? 'Atualizar Herói' : 'Cadastrar Herói'}
          </Text>
        </TouchableOpacity>

        {heroiEditando && (
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={limparFormulario}
          >
            <Text style={[styles.buttonText, styles.cancelButtonText]}>Cancelar Edição</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Lista */}
      <FlatList
        data={herois}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum herói cadastrado ainda.</Text>
        }
      />
    </KeyboardAvoidingView>
  );
}
