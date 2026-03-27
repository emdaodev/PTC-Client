export const encodeFileName = (file) => {
    const fileName = encodeURIComponent(file.name);

    return new File([file], fileName, { type: file.type });
};

export const formedFiles = (files) => {
    const fileForm = new FormData();
    for (let i = 0; i < files.length; i++) {
        const encodedFile = encodeFileName(files[i]);
        fileForm.append("files", encodedFile);
    }

    return fileForm;
};
