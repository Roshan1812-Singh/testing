import useOnlineStatus from "./useOnlineStatus";

function StatusBar() {
  const isOnline = useOnlineStatus();
  return <h1>{isOnline ? '✅ Online' : '❌ Disconnected'}</h1>
}

function SaveButton() {
  const isOnline = useOnlineStatus();

  function handleSaveClick() {
    console.log("✅ Saved Progress");

  }

  return (
    <button
      disabled={!isOnline}
      onClick={handleSaveClick}
    >
      {isOnline ? 'Save Progress' : 'Reconnecting....'}
    </button>
  )
}

export default function Status() {
  return (
    <>
      <SaveButton />
      <StatusBar /></>
  );
}