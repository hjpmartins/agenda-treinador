import { useState } from "react";
import { inputCls } from "../../ui";
import { Modal, Field, ModalActions, EmptyState } from "../common/Modal";

function TransferModal({ teams, onClose, onConfirm }) {
  const [targetId, setTargetId] = useState(teams[0]?.id || "");
  return (
    <Modal onClose={onClose} title="Copiar para outra equipa">
      {teams.length === 0 ? (
        <EmptyState text="Ainda não tens outra equipa criada. Cria uma primeiro em 'Gerir equipas'." />
      ) : (
        <>
          <p className="text-sm text-[#8A93A3] mb-3">
            Cria uma cópia deste registo (exercícios, objetivos e conteúdo) noutra equipa. Presenças/convocatória e resultado não são copiados, já que dependem do plantel de cada equipa.
          </p>
          <Field label="Equipa de destino">
            <select value={targetId} onChange={(e) => setTargetId(e.target.value)} className={inputCls}>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>{t.nome}</option>
              ))}
            </select>
          </Field>
        </>
      )}
      <ModalActions onCancel={onClose} onSave={() => onConfirm(targetId)} disabled={teams.length === 0} saveLabel="Copiar" />
    </Modal>
  );
}

function MovePlayerModal({ player, teams, onClose, onConfirm }) {
  const [targetId, setTargetId] = useState(teams[0]?.id || "");
  const [mode, setMode] = useState("mover"); // "mover" | "copiar"
  const isCopy = mode === "copiar";
  return (
    <Modal onClose={onClose} title="Mudar ou copiar de equipa">
      {teams.length === 0 ? (
        <EmptyState text="Ainda não tens outra equipa criada. Cria uma primeiro em 'Gerir equipas'." />
      ) : (
        <>
          <div className="flex gap-2 mb-4">
            <button
              type="button"
              onClick={() => setMode("mover")}
              className={`flex-1 text-sm font-medium rounded-md px-3 py-2 border transition-colors ${!isCopy ? "bg-[#EA5B13] text-[#14181F] border-[#EA5B13]" : "border-[#2E3644] text-[#C7CDD8] hover:border-[#5A6272]"}`}
            >
              Mudar (tirar daqui)
            </button>
            <button
              type="button"
              onClick={() => setMode("copiar")}
              className={`flex-1 text-sm font-medium rounded-md px-3 py-2 border transition-colors ${isCopy ? "bg-[#EA5B13] text-[#14181F] border-[#EA5B13]" : "border-[#2E3644] text-[#C7CDD8] hover:border-[#5A6272]"}`}
            >
              Copiar (ficar nas duas)
            </button>
          </div>
          <p className="text-sm text-[#F2EDE3] mb-3">
            {isCopy ? (
              <>Vais criar uma cópia de <b>{player.nome}</b> noutra equipa. Continua também no plantel atual — ficam duas fichas separadas, mudar uma não muda a outra.</>
            ) : (
              <>Vais mover <b>{player.nome}</b> para outra equipa. Ela deixa de aparecer no plantel atual e passa a fazer parte do plantel de destino.</>
            )}
          </p>
          <Field label="Equipa de destino">
            <select value={targetId} onChange={(e) => setTargetId(e.target.value)} className={inputCls}>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>{t.nome}</option>
              ))}
            </select>
          </Field>
          <p className="text-xs text-[#8A93A3] mt-3">
            {isCopy
              ? "A cópia leva a ficha toda (contactos, saúde, avaliações, testes físicos), mas começa sem presenças/estatísticas — essas ficam só na ficha original, por dependerem dos treinos/jogos já registados nesta equipa."
              : "A ficha dela (contactos, saúde, avaliações, testes físicos) mantém-se intacta. O histórico de presenças/estatísticas na equipa antiga continua guardado nos treinos/jogos já registados, mas deixa de contar nas estatísticas atuais."}
          </p>
        </>
      )}
      <ModalActions onCancel={onClose} onSave={() => onConfirm(targetId, mode)} disabled={teams.length === 0} saveLabel={isCopy ? "Copiar" : "Mudar de equipa"} />
    </Modal>
  );
}

export { TransferModal, MovePlayerModal };
