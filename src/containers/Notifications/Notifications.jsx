import { useCallback, useEffect, useRef, useState } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

import api from '../../axios';
import env from '../../env';
import Notification from './Notification/Notification';
import { checkForNotificationsDeleted, checkForNotificationsChanges } from '../../shared/utility';

import './Notifications.css';

const ANIMATION_DURATION = 500; // must match the transition in Notifications.css

const readStoredNotifications = () => JSON.parse(localStorage.getItem('notifications'));
const storeNotifications = (notifications) => localStorage.setItem('notifications', JSON.stringify(notifications));

// React 19 removed findDOMNode, so every CSSTransition needs its own nodeRef.
// TransitionGroup injects `in`, `onExited` etc. into its children; they are forwarded to CSSTransition.
const AnimatedNotification = ({ notification, onDelete, ...transitionProps }) => {
    const nodeRef = useRef(null);
    return (
        <CSSTransition
            {...transitionProps}
            nodeRef={nodeRef}
            timeout={ANIMATION_DURATION}
            classNames="NotificationAnimate">
            <div ref={nodeRef}>
                <Notification
                    notification={notification}
                    delete={onDelete}
                    className={'Notify-item ' + notification.type} />
            </div>
        </CSSTransition>
    );
};

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);
    const [visited, setVisited] = useState(false);
    const [isNewNotif, setIsNewNotif] = useState(false);

    useEffect(() => {
        //Get server response data
        //Go through all checks:
        //compare the data on initial start
        //sets it in local storage for further response data changes
        //sets the state corresponding to data
        const loadData = async () => {
            try {
                const res = await api.get('.json');
                let isNewNotification = false;
                const fetchedNotifications = [];
                for (const key in res.data) {
                    if (res.data[key]) {
                        fetchedNotifications.push({
                            ...res.data[key],
                            new: true,
                            deleted: false,
                            hasChanged: true
                        });
                    }
                }

                //Check and Initialise local storage key for notifications
                if (readStoredNotifications() === null) {
                    storeNotifications(fetchedNotifications);
                    isNewNotification = true;
                    setIsNewNotif(true);
                }

                //Check for deleted notification on server and return a new array
                const localStorageNotifications = checkForNotificationsDeleted(fetchedNotifications);

                //Compares the response data with current stored notifications
                //Adds, updates and removes
                const result = checkForNotificationsChanges(fetchedNotifications, localStorageNotifications, isNewNotification);

                //If new notifications are found sets the correct states
                if (result.hasChangedGlobal) {
                    storeNotifications(result.checkedNotifArr);
                    setIsNewNotif(result.isNewNotification);
                    setVisited(false);
                }
                setNotifications(result.checkedNotifArr);
            } catch (error) {
                console.error('Failed to load notifications', error);
            }
        };

        //load data on initial start
        loadData();

        //Simulate polling: repeated request to the server to check for new or updated/deleted notifications
        const intervalId = setInterval(loadData, env.pollingInterval);
        return () => clearInterval(intervalId);
    }, []);

    // open/hide notifications window and mark all notifications as seen
    const showNotificationsHandler = () => {
        const currentNotifications = (readStoredNotifications() || []).map(notification => ({
            ...notification,
            new: false
        }));
        setShowNotifications(prev => !prev);
        setVisited(true);
        setNotifications(currentNotifications);
        storeNotifications(currentNotifications);
    };

    //Delete notification on user click
    //Also passed to Notification.jsx where it is called once the expire time has passed (if it has one)
    const deleteNotificationHandler = useCallback((id) => {
        setNotifications(prev => {
            const updated = prev.map(notif => (notif.id === id ? { ...notif, deleted: true } : notif));
            storeNotifications(updated);
            return updated;
        });
    }, []);

    const visibleNotifications = notifications.filter(notification => !notification.deleted);

    // count of active notifications ('bonus' notifications are not counted)
    const count = visibleNotifications.filter(notification => notification.type !== 'bonus').length;

    //change badge color when the notifications are read
    const badgeClasses = ['Notification-counter'];
    if (!visited && isNewNotif) {
        badgeClasses.push('NewNotifications');
    }

    //animate notifications on click
    const notificationsWrapper = ['Notification-wrapper'];
    if (showNotifications) {
        notificationsWrapper.push('NotificationsShow');
    }

    const renderNotifications = () => visibleNotifications.map(notification => (
        <AnimatedNotification
            key={notification.id}
            notification={notification}
            onDelete={deleteNotificationHandler} />
    ));

    return (
        <>
            <div className="right Navigation-right">
                <div className='Notifications-wrapper'>
                    <p className={badgeClasses.join(' ')}>{count}</p>
                    <div className="material-icons right Notification-material-icon" onClick={showNotificationsHandler}>notifications</div>
                    <div className={notificationsWrapper.join(' ')}>
                        <div className='Inner-head'>
                            <h6 className='Inner-head-title'>NOTIFICATIONS</h6>
                        </div>
                        <TransitionGroup className='Inner-Notification-wrapper' appear={false}>
                            {renderNotifications()}
                        </TransitionGroup>
                    </div>
                </div>
            </div>
            <div className='NotificationsOverlay-wrapper'>
                <TransitionGroup className='Inner-Notification-wrapper NotificationsOverlay-group' appear={false}>
                    {renderNotifications()}
                </TransitionGroup>
            </div>
        </>
    );
};

export default Notifications;
