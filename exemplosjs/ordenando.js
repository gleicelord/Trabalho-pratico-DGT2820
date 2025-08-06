const swap = (vetor, i, j) => {
  [vetor[i], vetor[j]] = [vetor[j], vetor[i]];
};

const shuffle = (vetor, trocas) => {
  for (let i = 0; i < trocas; i++) {
    let i1 = Math.floor(Math.random() * vetor.length);
    let i2 = Math.floor(Math.random() * vetor.length);
    swap(vetor, i1, i2);
  }
};

const bubble_sort = (vetor) => {
  for (let i = 0; i < vetor.length - 1; i++) {
    for (let j = 0; j < vetor.length - i - 1; j++) {
      if (vetor[j] > vetor[j + 1]) {
        swap(vetor, j, j + 1);
      }
    }
  }
};

const selection_sort = (vetor) => {
  for (let i = 0; i < vetor.length; i++) {
    let min = i;
    for (let j = i + 1; j < vetor.length; j++) {
      if (vetor[j] < vetor[min]) min = j;
    }
    swap(vetor, i, min);
  }
};

const particionamento = (vetor, inicio, fim) => {
  const pivot = vetor[fim];
  let i = inicio - 1;
  for (let j = inicio; j < fim; j++) {
    if (vetor[j] < pivot) {
      i++;
      swap(vetor, i, j);
    }
  }
  swap(vetor, i + 1, fim);
  return i + 1;
};

const quick_sort = (vetor, inicio = 0, fim = vetor.length - 1) => {
  if (inicio < fim) {
    const pi = particionamento(vetor, inicio, fim);
    quick_sort(vetor, inicio, pi - 1);
    quick_sort(vetor, pi + 1, fim);
  }
};
