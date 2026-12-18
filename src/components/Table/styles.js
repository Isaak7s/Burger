import styled from 'styled-components';

export const Root = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  background: #fff;
  border-radius: 10px;
  overflow: hidden; /* Garante que os cantos arredondados apareçam */
`;

export const Header = styled.thead`
  background-color: #f8f9fa; /* Fundo leve para o header */
`;

export const Body = styled.tbody``;

export const Tr = styled.tr`
  border-bottom: 1px solid #eee;
`;

export const Th = styled.th`
  padding: 20px;
  color: #333;
  text-align: left;
  font-weight: 600;
`;

export const Td = styled.td`
  padding: 20px;
  vertical-align: middle;

  img {
    width: 80px;
    border-radius: 8px;
  }
`;

// Botões de controle estilizados
export const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  button {
    background: #f8f9fa;
    border: 1px solid #ddd;
    border-radius: 5px;
    padding: 5px 10px;
    cursor: pointer;
    font-weight: bold;

    &:hover {
      background: #e9ecef;
    }
  }
`;
