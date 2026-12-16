// The runtime entry of the antd adapter. scripts/build-runtime.js antd bundles it.
// Contract: a default export { modules, Root, extraScope }. See scripts/build-runtime.js.
import * as Antd from 'antd';
// Named imports only. The bundler keeps these icons and drops the rest of the icon package.
import {
  ArrowLeftOutlined, BellOutlined, CalendarOutlined, CheckCircleOutlined, CheckOutlined, CloseCircleOutlined,
  CloseOutlined, CopyOutlined, DeleteOutlined, DownloadOutlined, DownOutlined, EditOutlined, ExclamationCircleOutlined,
  ExportOutlined, EyeOutlined, FileTextOutlined, FilterOutlined, FolderOutlined, HomeOutlined, InfoCircleOutlined,
  LogoutOutlined, MailOutlined, MenuOutlined, MoreOutlined, PaperClipOutlined, PhoneOutlined, PlusOutlined,
  QuestionCircleOutlined, ReloadOutlined, RightOutlined, SaveOutlined, SearchOutlined, SendOutlined, SettingOutlined,
  SortAscendingOutlined, StarOutlined, TeamOutlined, UploadOutlined, UserOutlined, WarningOutlined,
} from '@ant-design/icons';

// The icons that the runtime has. Each is in scope by the name that the Ant Design documentation uses.
// A developer imports one as: import { PlusOutlined } from '@ant-design/icons';
const icons = {
  ArrowLeftOutlined, BellOutlined, CalendarOutlined, CheckCircleOutlined, CheckOutlined, CloseCircleOutlined,
  CloseOutlined, CopyOutlined, DeleteOutlined, DownloadOutlined, DownOutlined, EditOutlined, ExclamationCircleOutlined,
  ExportOutlined, EyeOutlined, FileTextOutlined, FilterOutlined, FolderOutlined, HomeOutlined, InfoCircleOutlined,
  LogoutOutlined, MailOutlined, MenuOutlined, MoreOutlined, PaperClipOutlined, PhoneOutlined, PlusOutlined,
  QuestionCircleOutlined, ReloadOutlined, RightOutlined, SaveOutlined, SearchOutlined, SendOutlined, SettingOutlined,
  SortAscendingOutlined, StarOutlined, TeamOutlined, UploadOutlined, UserOutlined, WarningOutlined,
};

// The default Ant Design theme. A project with its own theme puts its tokens here and builds the runtime again.
const theme = {};

// The root: the theme, and the App of antd. App gives message, notification and modal to AntApp.useApp().
function Root({ children }) {
  return (
    <Antd.ConfigProvider theme={theme}>
      <Antd.App>{children}</Antd.App>
    </Antd.ConfigProvider>
  );
}

export default {
  modules: { antd: Antd },
  Root,
  // The prototype defines its own function App, and that hides the App of antd. So the App of antd is also AntApp.
  extraScope: Object.assign({ icons, AntApp: Antd.App }, icons),
};
