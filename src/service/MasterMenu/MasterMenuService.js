import {
  createMasterMenu,
  deleteMasterMenu,
  getAllMasterMenu,
  getMasterMenuById,
  getParentMenu,
  updateMasterMenu,
} from "../../api/MasterMenu/MasterMenuApi";

export const MasterMenuService = {
  async loadDataMasterMenu() {
    const [resposeMasterMenu, responseParentMenu] = await Promise.all([
      getAllMasterMenu(),
      getParentMenu(),
    ]);

    return {
      dataMasterMenu: resposeMasterMenu.data,
      parentMenu: [
        {
          id_menu: 0,
          nama_menu: "-",
        },
        ...responseParentMenu.data,
      ],
    };
  },

  async getEditData(id) {
    const responseMasterMenu = await getMasterMenuById(id);

    return {
      idMenu: responseMasterMenu.data.id_menu,
      namaMenu: responseMasterMenu.data.nama_menu,
      urlMenu: responseMasterMenu.data.url_menu,
      sortOrder: responseMasterMenu.data.sort_order,
      showMenu: responseMasterMenu.data.show_menu,
      parentMenu: {
        id_menu: responseMasterMenu.data.parent_id,
        nama_menu: responseMasterMenu.data.parent_menu,
      },
    };
  },

  async submitAddorEdit(idMenu, data) {
    if (idMenu) {
      return await updateMasterMenu(idMenu, data);
    }
    return await createMasterMenu({
      ...data,
      createdAt: new Date().toISOString().slice(0, 19).replace("T", " "),
    });
  },

  async deleteData(id) {
    const response = await deleteMasterMenu(id);

    return response;
  },
};
