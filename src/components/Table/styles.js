import styled from 'styled-components';

export const Root = styled.table`
  width: 50%;

  margin: 20px;

  overflow: hidden;

  border-collapse: collapse;
  border-radius: 30px;
  background: #fff;
`;

export const Header = styled.thead`
  background-color: rgb(26, 26, 26);
`;

export const Body = styled.tbody``;

export const Th = styled.th`
  padding: 20px;

  text-align: left;
  font-weight: 600;

  color: rgb(255, 255, 255);
`;

export const Tr = styled.tr`
  border-bottom: 2px solid #040404;
`;

export const Td = styled.td`
  padding: 10px;

  img {
    width: 80px;
  }
`;

// Botões de controle estilizados
export const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  button {
    min-width: 30px;
    min-height: 30px;

    font-weight: bold;

    border-radius: 5px;
    border: 2px solid rgb(0, 0, 0);
    background: rgb(255, 255, 255);

    cursor: pointer;
    &:hover {
      background: rgb(177, 180, 184);
    }
    &:active {
      background: rgb(255, 255, 255);
    }
  }
`;
