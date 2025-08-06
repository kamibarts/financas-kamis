import { useState } from "react";
import { Text, View, Button } from "react-native";
import { StyleSheet } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#f5f5f5", // cinza claro
  },
  title: {
    fontSize: 22,
    color: "#979797ff", // azul escuro
    fontWeight: "bold",
  },
  text: {
    fontSize: 20,
    color: "#1e88e5", // azul médio
  },
  input: {
    width: "80%",
    borderWidth: 2,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#e3f2fd" // azul bem claro
  },
  button: {
    marginVertical: 10,
    backgroundColor: "#1e88e5"
  },
  imcResult: {
    fontSize: 18,
    color: "#ff0000ff", // vermelho
    marginTop: 10,
    fontWeight: "bold"
  }
});

export default function Index() {
  // Investimento Recorrente
  const [mensal, setMensal] = useState("");
  const [taxa, setTaxa] = useState("");
  const [tempo, setTempo] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularMontante = () => {
    const mensalValue = parseFloat(mensal.replace(",", "."));
    const i = parseFloat(taxa.replace(",", "."));
    const t = parseInt(tempo);
    if (!mensalValue || !i || !t) {
      setResultado("Preencha todos os campos corretamente.");
      return;
    }
    let montanteR = 0;
    let montanteS = mensalValue * t;
    for (let j = 1; j <= t; j++) {
      montanteR = montanteR + montanteR * i + mensalValue;
    }
    setResultado(`Montante investido: R$ ${montanteS.toFixed(2)}  
    Montante final: R$ ${montanteR.toFixed(2)}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Valor do financiamento:</Text>
      <TextInput
        placeholder="Digite o valor"
        style={styles.input}
        value={mensal}
        onChangeText={setMensal}
        keyboardType="numeric"
      />
      <Text style={styles.title}>Taxa de juros ao mês:</Text>
      <TextInput
        placeholder="Digite a taxa de juros"
        style={styles.input}
        value={taxa}
        onChangeText={setTaxa}
        keyboardType="numeric"
      />
      <Text style={styles.title}>Numero de parcelas:</Text>
      <TextInput
        placeholder="Digite o numero de parcelas"
        style={styles.input}
        value={tempo}
        onChangeText={setTempo}
        keyboardType="numeric"
      />
      <Button
        title="Calcular"
        color="#d84315"
        onPress={calcularMontante}
      />
      {resultado !== "" && (
        <Text style={styles.imcResult}>{resultado}</Text>
      )}
    </View>
  );
}