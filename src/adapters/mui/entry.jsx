// The runtime entry of the mui adapter. scripts/build-runtime.js mui bundles it.
// Contract: a default export { modules, Root, extraScope }. See scripts/build-runtime.js.
import * as Material from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Add from '@mui/icons-material/Add';
import ArrowBack from '@mui/icons-material/ArrowBack';
import AttachFile from '@mui/icons-material/AttachFile';
import CalendarMonth from '@mui/icons-material/CalendarMonth';
import Cancel from '@mui/icons-material/Cancel';
import Check from '@mui/icons-material/Check';
import CheckCircle from '@mui/icons-material/CheckCircle';
import ChevronRight from '@mui/icons-material/ChevronRight';
import Close from '@mui/icons-material/Close';
import ContentCopy from '@mui/icons-material/ContentCopy';
import Delete from '@mui/icons-material/Delete';
import Description from '@mui/icons-material/Description';
import Download from '@mui/icons-material/Download';
import Edit from '@mui/icons-material/Edit';
import Email from '@mui/icons-material/Email';
import ErrorOutline from '@mui/icons-material/ErrorOutlineOutlined';
import ExpandMore from '@mui/icons-material/ExpandMore';
import FilterList from '@mui/icons-material/FilterList';
import Folder from '@mui/icons-material/Folder';
import HelpOutline from '@mui/icons-material/HelpOutlineOutlined';
import Home from '@mui/icons-material/Home';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import Logout from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import MoreVert from '@mui/icons-material/MoreVert';
import Notifications from '@mui/icons-material/Notifications';
import OpenInNew from '@mui/icons-material/OpenInNew';
import People from '@mui/icons-material/People';
import Person from '@mui/icons-material/Person';
import Phone from '@mui/icons-material/Phone';
import Refresh from '@mui/icons-material/Refresh';
import Save from '@mui/icons-material/Save';
import Search from '@mui/icons-material/Search';
import Send from '@mui/icons-material/Send';
import Settings from '@mui/icons-material/Settings';
import Sort from '@mui/icons-material/Sort';
import Star from '@mui/icons-material/Star';
import Upload from '@mui/icons-material/Upload';
import Visibility from '@mui/icons-material/Visibility';
import WarningAmber from '@mui/icons-material/WarningAmber';

// The icons that the runtime has. Each is in scope as <Name>Icon, the name that the MUI documentation uses.
// A developer imports one as: import AddIcon from '@mui/icons-material/Add';
const icons = {
  AddIcon: Add, ArrowBackIcon: ArrowBack, AttachFileIcon: AttachFile, CalendarMonthIcon: CalendarMonth, CancelIcon: Cancel,
  CheckIcon: Check, CheckCircleIcon: CheckCircle, ChevronRightIcon: ChevronRight, CloseIcon: Close, ContentCopyIcon: ContentCopy,
  DeleteIcon: Delete, DescriptionIcon: Description, DownloadIcon: Download, EditIcon: Edit, EmailIcon: Email,
  ErrorOutlineIcon: ErrorOutline, ExpandMoreIcon: ExpandMore, FilterListIcon: FilterList, FolderIcon: Folder,
  HelpOutlineIcon: HelpOutline, HomeIcon: Home, InfoOutlinedIcon: InfoOutlined, LogoutIcon: Logout, MenuIcon: MenuIcon,
  MoreVertIcon: MoreVert, NotificationsIcon: Notifications, OpenInNewIcon: OpenInNew, PeopleIcon: People, PersonIcon: Person,
  PhoneIcon: Phone, RefreshIcon: Refresh, SaveIcon: Save, SearchIcon: Search, SendIcon: Send, SettingsIcon: Settings,
  SortIcon: Sort, StarIcon: Star, UploadIcon: Upload, VisibilityIcon: Visibility, WarningAmberIcon: WarningAmber,
};

// The default Material theme. A project with its own theme changes this line and builds the runtime again.
const theme = createTheme();

// The root: the theme, and the base styles of Material inside the frame of the prototype only.
function Root({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <Material.ScopedCssBaseline style={{ display: 'contents' }}>{children}</Material.ScopedCssBaseline>
    </ThemeProvider>
  );
}

export default {
  modules: { '@mui/material': Material },
  Root,
  extraScope: Object.assign({ icons, createTheme }, icons),
};
