export const getFilePath = (file) => {
  const filePath = file.path.split("\\");

  return `${filePath[1]}/${filePath[filePath.length - 1]}`;
};
